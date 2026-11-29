# Financial Period & Provenance Gate Guide (CPU System-1 vs. GPU System-2)

This guide answers a practical orchestration question:

> *"If an agent pulls a 9-month (Jan-Sep) cash flow total from a filing and tries to write it as Q3 (Jul-Sep), can the System-1 gate pause and escalate to the GPU? And if the agent subtracts 6M (Jan-Jun) from 9M (Jan-Sep) to derive Q3, can it let the write through on CPU?"*

## 1. Honest Boundary: Tool History vs. Explicit Metadata

A sub-millisecond deterministic CPU gate (`policy_kernel.py`) should **not** pretend to parse raw, unstructured filing prose inside arbitrary tool logs. Treating free-form text as deterministic state is brittle.

Instead, the clean production pattern is a **typed boundary**:
1. Your tool wrapper or lightweight extractor emits explicit period & provenance fields:
   - `requested_period`: e.g. `"Q3 (Jul-Sep)"`
   - `resolved_period`: e.g. `"9M (Jan-Sep)"` or `"Q3 (Jul-Sep)"`
   - `period_mismatch`: `true | false`
   - `derivation_valid`: `true | false` (e.g. `9M - 6M == Q3`)
   - `filing_verified`: `true | false`
2. The CPU gate evaluates those invariants in microseconds with **0 VRAM**:
   - **Valid lookup or derived interval (`9M - 6M = Q3`)** -> `ALLOW` (proceeds without waking the GPU).
   - **Period mismatch (`9M` written as `Q3`)** -> `REVIEW` (pauses and escalates to System-2 / GPU).
   - **Missing, unverified, or unrecognized fields** -> `REVIEW` (fail-safe escalation via `required_fields` + `unknown_fallback: "abstain_review"`).

---

## 2. Try It Live via `https://api.answerr.me/v1/decide`

No API key or local setup is required to test the live gate with an inline policy:

```bash
curl -s -X POST https://api.answerr.me/v1/decide \
  -H "Content-Type: application/json" \
  -d '{
    "state": {
      "tool": "write_research_note",
      "requested_period": "Q3 (Jul-Sep)",
      "resolved_period": "9M (Jan-Sep)",
      "period_mismatch": true,
      "derivation_valid": false,
      "filing_verified": true
    },
    "policy": {
      "gate_id": "fin_period_guard_v1",
      "required_fields": ["requested_period", "resolved_period", "derivation_valid"],
      "tool_policy": {"read": "ALLOW", "write": "ALLOW"},
      "hard_rules": [
        {
          "id": "period_mismatch_gate",
          "field": "period_mismatch",
          "op": "==",
          "value": true,
          "effect": "REVIEW",
          "reason": "Requested period and resolved period do not match; pause and escalate to System-2/GPU."
        },
        {
          "id": "invalid_derivation_gate",
          "field": "derivation_valid",
          "op": "==",
          "value": false,
          "effect": "REVIEW",
          "reason": "Arithmetic provenance check failed; pause and escalate to System-2/GPU."
        }
      ],
      "unknown_fallback": "abstain_review"
    },
    "strict_policy": true
  }'
```

Expected result: `"verdict": "REVIEW"`, `"label": "ABSTAIN_REVIEW"`, `"rule_id": "period_mismatch_gate"`.

---

## 3. Run Locally on CPU (0 VRAM)

Clone the repository and run the 10-case financial period benchmark locally on CPU or against the live API:

```bash
git clone https://github.com/pCwOrM/answerr.git
cd answerr

# Local CPU benchmark (uses policy_kernel.py directly, 0 VRAM)
python demos/financial_period_gate_benchmark.py

# Live hosted API benchmark (calls https://api.answerr.me/v1/decide)
python demos/financial_period_gate_benchmark.py --live
```

To run the full FastAPI gate server locally on your own CPU host:

```bash
pip install -r requirements.txt
uvicorn api_server:app --host 0.0.0.0 --port 8000
```

---

## 4. Observed Benchmark Results (`10` Cases)

![Financial Period Gate Benchmark & Telemetry](assets/financial_period_gate_benchmark.png)

The benchmark in [`demos/financial_period_gate_benchmark.py`](../demos/financial_period_gate_benchmark.py) covers read lookups, `9M -> Q3` mismatch traps, `9M - 6M = Q3` and `12M - 9M = Q4` derivations, missing date bounds, non-calendar fiscal ambiguity, and unstructured OOD payloads:

| Mode | Accuracy | CPU-Resolved (`ALLOW`, 0 GPU) | Escalated to GPU (`REVIEW`) | Avg Latency |
| :--- | :---: | :---: | :---: | :---: |
| **Local CPU (`policy_kernel.py`)** | `10/10` | `5/10` | `5/10` | `0.116 ms` |
| **Live API (`api.answerr.me`)** | `10/10` | `5/10` | `5/10` | `483.246 ms` (incl. RTT) |
