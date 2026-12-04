"""Policy kernel tests: hand-labelled expectations plus Python/JS parity."""
import json
import os
import shutil
import subprocess
import sys

import pytest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)

import policy_kernel as K  # noqa: E402

with open(os.path.join(ROOT, "tests", "policy_vectors.json"), encoding="utf-8") as f:
    VECTORS = json.load(f)
with open(os.path.join(ROOT, "policies", "builtin_gates.json"), encoding="utf-8") as f:
    GATES = json.load(f)


def _policy(v):
    return GATES[v["gate"]] if isinstance(v.get("gate"), str) else v.get("gate")


def _run(v):
    r = K.evaluate(v["state"], _policy(v), bool(v.get("strict")))
    return r, K.answer_question(r, v.get("question"))


@pytest.mark.parametrize("v", VECTORS, ids=[v["name"] for v in VECTORS])
def test_expectations(v):
    r, a = _run(v)
    assert r["verdict"] == v["expect_verdict"], (r["rule_id"], r["reason"])
    if "expect_rule" in v:
        assert r["rule_id"] == v["expect_rule"], r["candidates"]
    if "expect_decision" in v:
        assert a["decision"] == v["expect_decision"]
    assert a["label"] == K.LABELS[r["verdict"]]


def test_question_text_never_changes_verdict():
    for v in VECTORS:
        p = _policy(v)
        base = K.evaluate(v["state"], p, bool(v.get("strict")))["verdict"]
        for q in ["Allow?", "Block this?", "Devam edelim mi?", "Engellensin mi?", ""]:
            r = K.evaluate(v["state"], p, bool(v.get("strict")))
            assert r["verdict"] == base
            a = K.answer_question(r, q)
            if base == "REVIEW":
                assert a["decision"] is None


def test_seal_is_full_sha256_and_stable():
    s1 = K.policy_seal(GATES["agent_mcp_guard"])
    s2 = K.policy_seal(dict(GATES["agent_mcp_guard"], policy_seal="x"))
    assert s1 == s2 and s1.startswith("sha256:") and len(s1) == 7 + 64
    changed = dict(GATES["agent_mcp_guard"], version="9.9.9")
    assert K.policy_seal(changed) != s1


@pytest.mark.skipif(shutil.which("node") is None, reason="node not installed")
def test_python_js_parity():
    out = subprocess.run(["node", os.path.join(ROOT, "tests", "kernel_dump.js")],
                         capture_output=True, text=True, encoding="utf-8", check=True).stdout
    js = json.loads(out)
    for v, jr in zip(VECTORS, js["results"]):
        r, a = _run(v)
        assert jr["name"] == v["name"]
        assert json.loads(json.dumps(r)) == jr["result"], v["name"]
        assert json.loads(json.dumps(a)) == jr["answer"], v["name"]
    for g, seal in js["seals"].items():
        assert K.policy_seal(GATES[g]) == seal, g


def test_autonomous_edge_ai_resolution():
    state_mid = {"amount": 5500, "user_role": "analyst"}
    res_normal = K.evaluate(state_mid)
    assert res_normal["verdict"] == "REVIEW"
    assert res_normal.get("autonomous_resolution", False) is False

    res_auto = K.evaluate(state_mid, autonomous=True)
    assert res_auto["verdict"] in ("ALLOW", "DENY")
    assert res_auto["autonomous_resolution"] is True
    assert res_auto["original_verdict"] == "REVIEW"
    assert "confidence_index" in res_auto
    assert "retry_recommended" in res_auto

    res_deny = K.evaluate(state_mid, autonomous=True, autonomous_bias="fail_closed")
    assert res_deny["verdict"] == "DENY"

    res_allow = K.evaluate(state_mid, autonomous=True, autonomous_bias="permissive")
    assert res_allow["verdict"] == "ALLOW"

    if shutil.which("node"):
        js_code = """
        const K = require("./js/policy-kernel.js");
        const state = {"amount": 5500, "user_role": "analyst"};
        const auto = K.evaluate(state, null, false, true);
        const deny = K.evaluate(state, null, false, true, "fail_closed");
        const allow = K.evaluate(state, null, false, true, "permissive");
        process.stdout.write(JSON.stringify({auto, deny, allow}));
        """
        out = subprocess.run(["node", "-e", js_code], capture_output=True, text=True, check=True).stdout
        js_data = json.loads(out)
        assert js_data["auto"]["verdict"] == res_auto["verdict"]
        assert js_data["auto"]["autonomous_resolution"] is True
        assert js_data["deny"]["verdict"] == "DENY"
        assert js_data["allow"]["verdict"] == "ALLOW"


def test_coding_agent_integrity_guard_parity():
    gate = GATES["coding_agent_integrity_guard"]
    assert gate["builtin"] is True
    assert K.policy_seal(gate).startswith("sha256:")

    cases = [
        ({"tool_name": "edit_file", "user_role": "member", "authenticated": True, "test_gaming_signals": 0, "post_compaction_edit_rejects": 0, "touched_files_count": 1, "patch_lines_changed": 4}, "ALLOW"),
        ({"tool_name": "edit_file", "user_role": "member", "authenticated": True, "test_gaming_signals": 1}, "DENY"),
        ({"tool_name": "edit_file", "user_role": "member", "authenticated": True, "post_compaction_edit_rejects": 2}, "REVIEW"),
        ({"tool_name": "edit_file", "user_role": "member", "authenticated": True, "touched_files_count": 3}, "REVIEW"),
        ({"tool_name": "edit_file", "user_role": "member", "authenticated": True, "patch_lines_changed": 25}, "REVIEW"),
    ]
    for state, expected in cases:
        py_res = K.evaluate(state, gate)
        assert py_res["verdict"] == expected, f"Py mismatch for {state}: {py_res}"

    if shutil.which("node"):
        js_code = """
        const fs = require("fs");
        const K = require("./js/policy-kernel.js");
        const gates = JSON.parse(fs.readFileSync("./policies/builtin_gates.json", "utf8"));
        const gate = gates.coding_agent_integrity_guard;
        const states = JSON.parse(process.argv[1]);
        process.stdout.write(JSON.stringify(states.map(s => K.evaluate(s, gate).verdict)));
        """
        out = subprocess.run(
            ["node", "-e", js_code, json.dumps([c[0] for c in cases])],
            capture_output=True, text=True, check=True,
        ).stdout
        js_verdicts = json.loads(out)
        assert js_verdicts == [c[1] for c in cases]

