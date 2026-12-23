---
name: charterdraft
description: Drafts, reviews and versions project charters. Turns a rough project idea, brief, email thread or meeting notes into a sponsor-ready charter (problem, measurable objective, in/out of scope, stakeholders, risks with mitigations, success metrics, governance), runs a scope-creep-focused quality review, keeps version history with diffs, and renders markdown. Ten industry templates. Local-first, no network. Use when the user asks for a project charter, project initiation document (PID), project brief, kick-off one-pager, or wants a charter checked before sponsor sign-off.
---

# Charter Draftsman

Everything goes through one CLI that keeps charters in a local JSON file. No network calls.

```
node <skill-dir>/scripts/charter.mjs <command> [options]
```

Needs Node.js 18.17+. `--help` lists all commands; add `--json` when you need to parse output.
Data lives in `./.charterdraft/charters.json` (or `--store PATH` / `CHARTERDRAFT_STORE`). Tell the user
where on first use. Never delete it.

## Workflow

1. **Gather.** Get what the user already has (brief, notes, email) before asking questions. Ask only
   for what is missing and decisive: sponsor, the problem, the outcome that defines success, the
   budget envelope and the delivery window. Never invent names, budgets, dates or figures — leave the
   field empty or write the gap as a question in the text (e.g. "Budget: to be confirmed by sponsor").
2. **Create.** `new --name "Project name" [--template KEY] [--preset startup|enterprise|nonprofit]`.
   Use a template (`templates` lists them) only as scaffolding when the user has little material;
   templates fill empty fields only and their wording must be replaced with the user's specifics.
3. **Write fields** with your own drafting, grounded in the user's material:
   ```bash
   node scripts/charter.mjs set --json '{"problemStatement":"...","objective":"...","scopeIn":"...","scopeOut":"..."}'
   node scripts/charter.mjs set successMetrics @metrics.txt
   ```
   Fields: `projectName sponsor projectManager problemStatement objective scopeIn scopeOut timeline
   budget stakeholders risks successMetrics communicationPlan`. Put one item per line in list-like
   fields (scope, stakeholders, risks, metrics).
4. **Review.** `review` returns blockers, warnings and tips with a score. Fix blockers; for each
   warning either fix it or tell the user why it stays. Then re-run `review`.
5. **Save and render.** `save --note "what changed"` before showing the user a draft, then
   `render --out <name>-charter.md`. Offer conversion to the format they need.

## Drafting standard (what good looks like)

- **Problem statement:** who is affected, what it costs now, why act now. One short paragraph.
- **Objective:** one sentence with a measurable target and date ("Cut RFI turnaround from 9 to 3
  working days by end of Q3"). The review flags objectives with no number, % or date.
- **Scope:** in-scope items are deliverables, not activities. Out of scope needs at least two
  explicit exclusions — especially the obvious adjacent work people will assume is included. Thin
  exclusions are the commonest cause of scope creep.
- **Risks:** each line = risk + mitigation + owner where known ("Supplier lead times slip — order
  long-lead items in week 2; owner: procurement").
- **Success metrics:** 3–5, each with a baseline or target.
- **Governance:** decision forum, cadence, who approves changes to scope, budget and dates.

## Versions

`save` snapshots (50 kept). `history`, `diff <id>` (vs current) or `diff <a> <b>`, and
`restore <id>` (the current draft is auto-saved first, so nothing is lost). When a sponsor asks
"what changed since last week?", use `diff`.

## Interop

`export --out file.json` produces the same JSON as the Charter Draftsman web app's export.

## Boundaries

This produces a draft for human approval. Do not describe a charter as approved or signed off. The
review checks structure and clarity, not whether the project is a good idea — say so if asked.
