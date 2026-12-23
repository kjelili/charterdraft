#!/usr/bin/env node
/**
 * Charter Draftsman CLI — draft, review and version project charters locally.
 * Zero dependencies (Node 18.17+). Reads/writes one local JSON file. No network.
 */
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import * as core from "./lib/core.mjs";
import { CliError, fail, isDirectRun, mainWrapper, readJsonArg, readStore, readTextArg, resolveStore, writeOutput, writeStore, clean } from "./lib/store.mjs";

const DEFAULT_STORE = ".charterdraft/charters.json";
const MAX_VERSIONS = 50;
const EMPTY = { version: 1, active: null, charters: [] };

const HELP = `Charter Draftsman — project charters, reviewed and versioned locally

Usage: node charter.mjs <command> [options]

  new        --name N [--template KEY] [--preset startup|enterprise|nonprofit]
  list                                   all charters (* = active)
  use        <id|name>                   switch active charter
  templates                              industry templates and presets
  set        <field> <text | @file | ->  set one field
  set        --json '{"field":"text",...}'  set several fields
  template   <KEY> [--overwrite]         fill empty fields from an industry template
  preset     <startup|enterprise|nonprofit>
  show       [--field F]                 current field values
  review                                 quality review (blockers, warnings, tips)
  render     [--out FILE.md]             charter as markdown
  save       [--note TEXT]               snapshot a version
  history                                saved versions
  diff       <versionId> [<versionId>]   compare a version with another or the current draft
  restore    <versionId>                 bring a version back as the current draft
  export     --out FILE.json             web-app compatible JSON export

Global: --store PATH (default ./${DEFAULT_STORE} or $CHARTERDRAFT_STORE), --charter ID, --json, --help
Fields: ${core.FIELDS.join(", ")}
`;

function pick(store, idOrName) {
  const key = idOrName ?? store.active;
  if (!key) fail("No charter selected. Create one with `new --name ...` or pick one with `use`.");
  const lower = String(key).toLowerCase();
  const found =
    store.charters.find((c) => c.id === key) ??
    store.charters.find((c) => c.id.startsWith(key)) ??
    store.charters.find((c) => c.form.projectName.toLowerCase() === lower);
  if (!found) fail(`Charter not found: ${key}. Run \`list\`.`);
  return found;
}

function renderReview(r) {
  const icon = { blocker: "✖", warning: "!", tip: "·" };
  const lines = [`Charter review: ${r.score}/100 — ${r.grade} (fields completed: ${r.completion}%)`, ""];
  if (!r.findings.length) lines.push("No issues found.");
  for (const f of r.findings) lines.push(`${icon[f.severity]} [${f.severity}] ${core.FIELD_LABELS[f.field] ?? f.field}: ${f.message}`);
  return lines.join("\n");
}

export function run(argv, { stdout = process.stdout, now: nowOverride } = {}) {
  const { values: o, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      store: { type: "string" },
      charter: { type: "string" },
      json: { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
      name: { type: "string" },
      template: { type: "string" },
      preset: { type: "string" },
      overwrite: { type: "boolean", default: false },
      field: { type: "string" },
      out: { type: "string" },
      note: { type: "string" },
      now: { type: "string" }
    }
  });
  const [command, ...rest] = positionals;
  const out = (text, data) => stdout.write(`${o.json ? JSON.stringify(data ?? text, null, 2) : text}\n`);
  if (o.help || !command || command === "help") return out(HELP, { help: HELP });

  const now = nowOverride ?? (o.now ? new Date(o.now) : new Date());
  const stamp = now.toISOString();
  const storePath = resolveStore(o.store, "CHARTERDRAFT_STORE", DEFAULT_STORE);
  const store = readStore(storePath, EMPTY);
  if (!Array.isArray(store.charters)) fail("Data file has no charters array.");
  const save = () => writeStore(storePath, store);
  const profileOf = (c) => core.presets[c.preset];

  switch (command) {
    case "new": {
      const name = clean(o.name, 200);
      if (!name) fail("new needs --name.");
      if (o.preset && !core.presets[o.preset]) fail(`Unknown preset. Use: ${Object.keys(core.presets).join(", ")}`);
      let form = core.setField(core.initialForm, "projectName", name);
      if (o.template) form = core.applyIndustryTemplate(form, o.template);
      const charter = { id: randomUUID(), preset: o.preset ?? "enterprise", industryTemplate: o.template ?? null, form, createdAt: stamp, updatedAt: stamp, versions: [] };
      store.charters.push(charter);
      store.active = charter.id;
      save();
      return out(`Created charter ${charter.id.slice(0, 8)} "${name}"${o.template ? ` from the ${o.template} template` : ""} (preset ${charter.preset}).`, { charter });
    }
    case "list": {
      const rows = store.charters.map((c) => `${c.id === store.active ? "*" : " "} ${c.id.slice(0, 8)}  ${c.form.projectName || "Untitled"}  — ${core.completionScore(c.form)}% complete, ${c.versions.length} version(s), updated ${c.updatedAt.slice(0, 10)}`);
      return out(rows.length ? rows.join("\n") : "No charters yet.", { charters: store.charters.map(({ versions, ...c }) => ({ ...c, versionCount: versions.length })), active: store.active });
    }
    case "use": {
      const c = pick(store, rest[0]);
      store.active = c.id;
      save();
      return out(`Active charter: ${c.form.projectName} (${c.id.slice(0, 8)})`, { active: c.id });
    }
    case "templates": {
      const t = Object.entries(core.industryTemplates).map(([k, v]) => `  ${k.padEnd(15)} ${v.name}`);
      const p = Object.entries(core.presets).map(([k, v]) => `  ${k.padEnd(15)} ${v.tone}`);
      return out(["Industry templates:", ...t, "", "Presets (tone, default risks and governance):", ...p].join("\n"), { templates: core.industryTemplates, presets: core.presets });
    }
    case "set": {
      const c = pick(store, o.charter);
      let updates;
      if (rest.length === 0) fail("set needs <field> <text> or --json.");
      if (rest[0].startsWith("{") || rest[0].startsWith("@{")) updates = readJsonArg(rest[0]);
      else if (rest.length >= 2) updates = { [rest[0]]: readTextArg(rest.slice(1).join(" ")) };
      else fail(`Missing text for ${rest[0]}.`);
      let form = c.form;
      for (const [key, value] of Object.entries(updates)) form = core.setField(form, key, value);
      c.form = form;
      c.updatedAt = stamp;
      save();
      return out(`Updated ${Object.keys(updates).join(", ")}. Completion ${core.completionScore(form)}%.`, { form });
    }
    case "template": {
      const c = pick(store, o.charter);
      if (!rest[0]) fail("template needs a template key (see `templates`).");
      const before = c.form;
      c.form = core.applyIndustryTemplate(c.form, rest[0], { overwrite: o.overwrite });
      c.industryTemplate = rest[0];
      c.updatedAt = stamp;
      save();
      const changed = core.diffForms(before, c.form).map((d) => d.field);
      return out(`Applied ${rest[0]} template to: ${changed.join(", ") || "nothing (all fields already filled; use --overwrite)"}.`, { changed });
    }
    case "preset": {
      const c = pick(store, o.charter);
      if (!core.presets[rest[0]]) fail(`Unknown preset. Use: ${Object.keys(core.presets).join(", ")}`);
      c.preset = rest[0];
      c.updatedAt = stamp;
      save();
      return out(`Preset set to ${rest[0]}: ${core.presets[rest[0]].tone}.`, { preset: rest[0] });
    }
    case "show": {
      const c = pick(store, o.charter);
      if (o.field) {
        if (!core.FIELDS.includes(o.field)) fail(`Unknown field. Fields: ${core.FIELDS.join(", ")}`);
        return out(c.form[o.field] || "(empty)", { [o.field]: c.form[o.field] });
      }
      const lines = core.FIELDS.map((k) => `${core.FIELD_LABELS[k]} [${k}]:\n  ${(c.form[k] || "(empty)").replace(/\n/g, "\n  ")}`);
      return out([`${c.form.projectName} — preset ${c.preset}`, "", ...lines].join("\n"), { charter: c });
    }
    case "review": {
      const c = pick(store, o.charter);
      const r = core.reviewCharter(c.form);
      return out(renderReview(r), r);
    }
    case "render": {
      const c = pick(store, o.charter);
      const md = core.buildCharter(c.form, profileOf(c), { date: now });
      if (o.out) return out(`Wrote ${writeOutput(o.out, md)}`, { file: o.out });
      return out(md, { markdown: md });
    }
    case "save": {
      const c = pick(store, o.charter);
      const version = { id: randomUUID().slice(0, 8), label: c.form.projectName || "Untitled Project", savedAt: stamp, preset: c.preset, industryTemplate: c.industryTemplate, note: clean(o.note, 300), form: c.form };
      c.versions = [version, ...c.versions].slice(0, MAX_VERSIONS);
      save();
      return out(`Saved version ${version.id}${version.note ? ` — ${version.note}` : ""}.`, { version });
    }
    case "history": {
      const c = pick(store, o.charter);
      const rows = c.versions.map((v) => `${v.id}  ${v.savedAt.slice(0, 16).replace("T", " ")}  ${core.completionScore(v.form)}%  ${v.note || ""}`);
      return out(rows.length ? rows.join("\n") : "No saved versions. Use `save`.", { versions: c.versions });
    }
    case "diff": {
      const c = pick(store, o.charter);
      const find = (id) => c.versions.find((v) => v.id === id) ?? fail(`Version not found: ${id}`);
      if (!rest[0]) fail("diff needs a version id (see `history`).");
      const a = find(rest[0]);
      const b = rest[1] ? find(rest[1]) : { id: "current", form: c.form };
      const changes = core.diffForms(a.form, b.form);
      const text = changes.length
        ? changes.map((d) => `## ${core.FIELD_LABELS[d.field]}\n- before: ${d.before || "(empty)"}\n+ after:  ${d.after || "(empty)"}`).join("\n\n")
        : "No differences.";
      return out(`Diff ${a.id} → ${b.id}\n\n${text}`, { changes });
    }
    case "restore": {
      const c = pick(store, o.charter);
      const v = c.versions.find((x) => x.id === rest[0]) ?? fail(`Version not found: ${rest[0]}`);
      const backup = { id: randomUUID().slice(0, 8), label: c.form.projectName, savedAt: stamp, preset: c.preset, industryTemplate: c.industryTemplate, note: `auto-saved before restoring ${v.id}`, form: c.form };
      c.versions = [backup, ...c.versions].slice(0, MAX_VERSIONS);
      c.form = core.normalizeForm(v.form);
      c.preset = v.preset ?? c.preset;
      c.updatedAt = stamp;
      save();
      return out(`Restored version ${v.id}. Previous draft kept as version ${backup.id}.`, { restored: v.id, backup: backup.id });
    }
    case "export": {
      const c = pick(store, o.charter);
      if (!o.out) fail("export needs --out FILE.json");
      const payload = core.exportPayload({ form: c.form, preset: c.preset, profile: profileOf(c), date: now });
      return out(`Exported to ${writeOutput(o.out, JSON.stringify(payload, null, 2))}`, { file: o.out });
    }
    default:
      fail(`Unknown command "${command}". Run with --help.`);
  }
  return undefined;
}

if (isDirectRun(import.meta.url, fileURLToPath)) mainWrapper(run, core.ValidationError);
export { CliError };
