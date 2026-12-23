import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sandbox, assertNoNetwork } from "./harness.mjs";
import * as core from "../charterdraft/scripts/lib/core.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../charterdraft");
const CLI = path.join(ROOT, "scripts/charter.mjs");

test("template fills only empty fields and never leaks a stray key", () => {
  const form = core.setField(core.initialForm, "objective", "Mine");
  const next = core.applyIndustryTemplate(form, "healthcare");
  assert.equal(next.objective, "Mine");
  assert.equal(next.projectName, core.industryTemplates.healthcare.name);
  assert.deepEqual(Object.keys(next).sort(), [...core.FIELDS].sort());
  assert.equal(core.applyIndustryTemplate(form, "healthcare", { overwrite: true }).objective, core.industryTemplates.healthcare.objective);
  assert.throws(() => core.applyIndustryTemplate(form, "nope"), core.ValidationError);
});

test("review flags blockers, unmeasurable objectives, scope overlap and vague wording", () => {
  const empty = core.reviewCharter({});
  assert.equal(empty.grade, "Not ready");
  const r = core.reviewCharter({
    projectName: "X", sponsor: "S", problemStatement: "P",
    objective: "Improve things for users etc",
    scopeIn: "Mobile app\nAdmin portal", scopeOut: "Admin portal",
    successMetrics: "Happier users"
  });
  const msgs = r.findings.map((f) => `${f.severity}:${f.field}`);
  assert.ok(msgs.includes("blocker:scopeOut"));
  assert.ok(msgs.includes("warning:objective"));
  assert.ok(r.findings.some((f) => /Vague wording/.test(f.message)));
  const good = core.reviewCharter({
    projectName: "X", sponsor: "S", projectManager: "PM", problemStatement: "P", budget: "£50k",
    objective: "Cut onboarding time from 10 to 4 days by Q3",
    scopeIn: "Mobile app", scopeOut: "Billing\nHR system", stakeholders: "Ops",
    risks: "Vendor slip — mitigate via weekly checkpoints", communicationPlan: "Fortnightly steering",
    successMetrics: "Onboarding under 4 days\nNPS from 20 to 40\nZero data incidents"
  });
  assert.equal(good.findings.filter((f) => f.severity !== "tip").length, 0, JSON.stringify(good.findings));
  assert.equal(good.grade, "Ready for sponsor review");
});

test("CLI lifecycle: new, set, save, diff, restore, render, export", () => {
  const { dir, cli } = sandbox(CLI, "charter-");
  assert.equal(cli(["new", "--name", "Alpha", "--template", "construction"]).code, 0);
  assert.match(cli(["set", "sponsor", "Jane"]).out, /Updated sponsor/);
  const v1 = cli(["save", "--note", "first", "--json"]).json().version.id;
  cli(["set", "--json", JSON.stringify({ budget: "£10k", objective: "Cut X by 20% by Q2" })]);
  const diff = cli(["diff", v1, "--json"]).json().changes.map((c) => c.field).sort();
  assert.deepEqual(diff, ["budget", "objective"]);
  assert.match(cli(["restore", v1]).out, /Restored version/);
  assert.equal(cli(["show", "--field", "budget", "--json"]).json().budget, "");
  assert.equal(cli(["history", "--json"]).json().versions.length, 2, "pre-restore draft auto-saved");
  const md = cli(["render"]).out;
  assert.match(md, /# Project Charter: Alpha/);
  const file = path.join(dir, "out.json");
  cli(["export", "--out", file]);
  const payload = JSON.parse(fs.readFileSync(file, "utf8"));
  assert.deepEqual(Object.keys(payload), ["generatedAt", "preset", "completionScore", "form", "charter"]);
});

test("CLI errors are clear and exit 2", () => {
  const { cli } = sandbox(CLI, "charter-");
  assert.match(cli(["review"]).err, /No charter selected/);
  cli(["new", "--name", "A"]);
  const bad = cli(["set", "colour", "red"]);
  assert.equal(bad.code, 2);
  assert.match(bad.err, /Unknown field/);
  assert.match(cli(["preset", "huge"]).err, /Unknown preset/);
});

test("multiple charters and selection by name", () => {
  const { cli } = sandbox(CLI, "charter-");
  cli(["new", "--name", "One"]);
  cli(["new", "--name", "Two"]);
  assert.match(cli(["use", "one"]).out, /Active charter: One/);
  assert.match(cli(["list"]).out, /\* \w{8}\s+One/);
});

test("no network or code execution primitives", () => {
  assertNoNetwork(assert, [CLI, path.join(ROOT, "scripts/lib/core.mjs"), path.join(ROOT, "scripts/lib/store.mjs")]);
});
