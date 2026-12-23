# Charter review rules

`review` is deterministic. Score = 100 − (15 × blockers + 6 × warnings + 2 × tips), floor 0.

| Severity | Check |
|---|---|
| blocker | Empty: project name, sponsor, problem statement, objective, in scope, out of scope, success metrics |
| blocker | The same item appears in both in-scope and out-of-scope |
| warning | No project manager, budget, stakeholders, risks or governance |
| warning | Objective has no number, %, amount or date |
| warning | Success metrics without a target or baseline (each line/semicolon item is checked) |
| warning | Fewer than two explicit out-of-scope exclusions |
| warning | Risks listed with no mitigation, owner or monitoring wording |
| warning / tip | Vague wording ("etc", "as needed", "TBD", "where possible", "including but not limited to" …) — warning in objective and in-scope, tip elsewhere |
| tip | Fewer than 3 or more than 7 success metrics |

Grades: any blocker → **Not ready**; ≥85 → **Ready for sponsor review**; ≥65 → **Nearly ready**;
otherwise **Needs work**.

The rules check structure and clarity only. They cannot judge whether the objective is the right one.
