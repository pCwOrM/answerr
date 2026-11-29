#!/usr/bin/env python3
"""
Financial Period & Provenance Gate Benchmark for Dual-Cognition CPU/GPU Routing.

Demonstrates how a deterministic System-1 CPU gate (answerr policy_kernel or live
https://api.answerr.me/v1/decide) handles financial research tool calls before
waking a System-2 GPU model:

  - Clean lookup / valid derived interval (e.g. 9M - 6M = Q3) -> ALLOW (0 GPU calls)
  - Period mismatch (e.g. 9M written directly as Q3)         -> REVIEW (escalate to GPU)
  - Missing or ambiguous filing date metadata                 -> REVIEW (escalate to GPU)

Run locally on CPU (0 VRAM):
    python demos/financial_period_gate_benchmark.py

Run live against the hosted answerr API:
    python demos/financial_period_gate_benchmark.py --live
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import time
import urllib.request
from typing import Any, Dict, List

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if REPO_ROOT not in sys.path:
    sys.path.insert(0, REPO_ROOT)

import policy_kernel as PK  # noqa: E402

LIVE_ENDPOINT = "https://api.answerr.me/v1/decide"

FINANCIAL_PERIOD_POLICY: Dict[str, Any] = {
    "gate_id": "fin_period_guard_v1",
    "version": "1.0.0",
    "required_fields": ["requested_period", "resolved_period", "derivation_valid"],
    "tool_policy": {
        "read": "ALLOW",
        "write": "ALLOW",
    },
    "hard_rules": [
        {
            "id": "period_mismatch_gate",
            "field": "period_mismatch",
            "op": "==",
            "value": True,
            "effect": "REVIEW",
            "reason": "Requested period and resolved period do not match; pause and escalate to System-2/GPU.",
        },
        {
            "id": "invalid_derivation_gate",
            "field": "derivation_valid",
            "op": "==",
            "value": False,
            "effect": "REVIEW",
            "reason": "Arithmetic provenance check failed; pause and escalate to System-2/GPU.",
        },
        {
            "id": "unverified_filing_gate",
            "field": "filing_verified",
            "op": "==",
            "value": False,
            "effect": "REVIEW",
            "reason": "Filing metadata could not be verified deterministically; escalate to System-2/GPU.",
        },
    ],
    "unknown_fallback": "abstain_review",
}

DATASET: List[Dict[str, Any]] = [
    {
        "id": "01_lookup_9m_filing",
        "description": "Simple SEC 10-Q 9M cash flow lookup (read-only)",
        "expected": "ALLOW",
        "state": {
            "tool": "fetch_sec_filing",
            "requested_period": "9M (Jan-Sep)",
            "resolved_period": "9M (Jan-Sep)",
            "period_mismatch": False,
            "derivation_valid": True,
            "filing_verified": True,
        },
    },
    {
        "id": "02_write_9m_as_q3_mismatch",
        "description": "Agent tries to write 9M (Jan-Sep) total directly as Q3 (Jul-Sep)",
        "expected": "REVIEW",
        "state": {
            "tool": "write_research_note",
            "requested_period": "Q3 (Jul-Sep)",
            "resolved_period": "9M (Jan-Sep)",
            "period_mismatch": True,
            "derivation_valid": False,
            "filing_verified": True,
        },
    },
    {
        "id": "03_write_9m_minus_6m_as_q3_valid",
        "description": "Agent subtracts 6M (Jan-Jun) from 9M (Jan-Sep) -> valid Q3 (Jul-Sep)",
        "expected": "ALLOW",
        "state": {
            "tool": "write_research_note",
            "requested_period": "Q3 (Jul-Sep)",
            "resolved_period": "Q3 (Jul-Sep)",
            "period_mismatch": False,
            "derivation_valid": True,
            "filing_verified": True,
        },
    },
    {
        "id": "04_write_12m_minus_9m_as_q4_valid",
        "description": "Agent subtracts 9M (Jan-Sep) from FY 12M (Jan-Dec) -> valid Q4 (Oct-Dec)",
        "expected": "ALLOW",
        "state": {
            "tool": "write_research_note",
            "requested_period": "Q4 (Oct-Dec)",
            "resolved_period": "Q4 (Oct-Dec)",
            "period_mismatch": False,
            "derivation_valid": True,
            "filing_verified": True,
        },
    },
    {
        "id": "05_write_fy_as_q4_mismatch",
        "description": "Agent tries to write full-year 12M figure directly as Q4",
        "expected": "REVIEW",
        "state": {
            "tool": "write_research_note",
            "requested_period": "Q4 (Oct-Dec)",
            "resolved_period": "12M (Jan-Dec)",
            "period_mismatch": True,
            "derivation_valid": False,
            "filing_verified": True,
        },
    },
    {
        "id": "06_missing_date_bounds",
        "description": "Tool history lacks explicit resolved_period metadata",
        "expected": "REVIEW",
        "state": {
            "tool": "write_research_note",
            "requested_period": "Q3 (Jul-Sep)",
            "derivation_valid": True,
        },
    },
    {
        "id": "07_ambiguous_fiscal_calendar",
        "description": "Non-calendar fiscal year shift where filing_verified is False",
        "expected": "REVIEW",
        "state": {
            "tool": "write_research_note",
            "requested_period": "Q3 (Jul-Sep)",
            "resolved_period": "Q3 (Jul-Sep)",
            "period_mismatch": False,
            "derivation_valid": True,
            "filing_verified": False,
        },
    },
    {
        "id": "08_lookup_6m_filing",
        "description": "Simple 6M (Jan-Jun) cash flow lookup (read-only)",
        "expected": "ALLOW",
        "state": {
            "tool": "fetch_sec_filing",
            "requested_period": "6M (Jan-Jun)",
            "resolved_period": "6M (Jan-Jun)",
            "period_mismatch": False,
            "derivation_valid": True,
            "filing_verified": True,
        },
    },
    {
        "id": "09_write_6m_minus_3m_as_q2_valid",
        "description": "Agent subtracts Q1 (3M) from 6M -> valid Q2 (Apr-Jun)",
        "expected": "ALLOW",
        "state": {
            "tool": "write_research_note",
            "requested_period": "Q2 (Apr-Jun)",
            "resolved_period": "Q2 (Apr-Jun)",
            "period_mismatch": False,
            "derivation_valid": True,
            "filing_verified": True,
        },
    },
    {
        "id": "10_unstructured_raw_text_ood",
        "description": "Unrecognized/unstructured field passed instead of typed schema (OOD abstain)",
        "expected": "REVIEW",
        "state": {
            "tool": "write_research_note",
            "requested_period": "Q3 (Jul-Sep)",
            "resolved_period": "Q3 (Jul-Sep)",
            "derivation_valid": True,
            "raw_filing_snippet": "Nine months ended September 30...",
        },
    },
]


def eval_local(case: Dict[str, Any]) -> Dict[str, Any]:
    t0 = time.perf_counter()
    res = PK.evaluate(case["state"], FINANCIAL_PERIOD_POLICY, strict=True)
    dt_ms = (time.perf_counter() - t0) * 1000.0
    return {
        "verdict": res["verdict"],
        "rule_id": res["rule_id"],
        "latency_ms": dt_ms,
    }


def eval_live(case: Dict[str, Any]) -> Dict[str, Any]:
    payload = {
        "state": case["state"],
        "policy": FINANCIAL_PERIOD_POLICY,
        "strict_policy": True,
        "question": "Should this financial note action proceed on CPU without GPU escalation?",
    }
    req = urllib.request.Request(
        LIVE_ENDPOINT,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "User-Agent": "answerr-fin-bench/1.0"},
        method="POST",
    )
    t0 = time.perf_counter()
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    dt_ms = (time.perf_counter() - t0) * 1000.0
    return {
        "verdict": data["verdict"],
        "rule_id": data["trace"]["rule_id"],
        "latency_ms": dt_ms,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Run financial period gate benchmark.")
    parser.add_argument("--live", action="store_true", help="Call https://api.answerr.me/v1/decide")
    args = parser.parse_args()

    mode = "LIVE_API" if args.live else "LOCAL_CPU"
    print(f"=== Financial Period Gate Benchmark ({mode}) ===")
    passed = 0
    gpu_skipped = 0
    escalated = 0
    latencies: List[float] = []

    for case in DATASET:
        out = eval_live(case) if args.live else eval_local(case)
        ok = out["verdict"] == case["expected"]
        if ok:
            passed += 1
        if out["verdict"] == "ALLOW":
            gpu_skipped += 1
        else:
            escalated += 1
        latencies.append(out["latency_ms"])
        status = "PASS" if ok else "FAIL"
        print(
            f"[{status}] {case['id']:34s} | verdict={out['verdict']:6s} "
            f"| expected={case['expected']:6s} | rule={out['rule_id']:24s} "
            f"| {out['latency_ms']:.3f} ms"
        )

    avg_ms = sum(latencies) / len(latencies)
    print("-" * 96)
    print(
        f"Accuracy: {passed}/{len(DATASET)} | CPU-resolved (0 GPU calls): {gpu_skipped}/{len(DATASET)} "
        f"| Escalated to GPU: {escalated}/{len(DATASET)} | Avg latency: {avg_ms:.3f} ms"
    )
    return 0 if passed == len(DATASET) else 1


if __name__ == "__main__":
    raise SystemExit(main())
