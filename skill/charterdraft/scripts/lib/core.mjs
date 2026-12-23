// Charter Draftsman core — shared by the web app (src/App.jsx) and the agent skill.
// Pure data and functions: no DOM, no storage, no network.

export const initialForm = {
  projectName: "",
  sponsor: "",
  projectManager: "",
  problemStatement: "",
  objective: "",
  scopeIn: "",
  scopeOut: "",
  timeline: "12 weeks",
  budget: "",
  stakeholders: "",
  risks: "",
  successMetrics: "",
  communicationPlan: ""
};

export const presets = {
  startup: {
    tone: "Ambitious and focused",
    risks: "Resource stretch, integration risk, changing priorities",
    communicationPlan:
      "Weekly product huddle, bi-weekly sponsor check-in, monthly board update"
  },
  enterprise: {
    tone: "Structured and compliance-aware",
    risks: "Vendor dependency, security controls, cross-team alignment delays",
    communicationPlan:
      "Steering committee every two weeks, architecture review board monthly"
  },
  nonprofit: {
    tone: "Impact-driven and transparent",
    risks: "Funding volatility, volunteer capacity, dependency on partner timelines",
    communicationPlan:
      "Fortnightly impact sync, monthly donor summary, quarterly advisory review"
  }
};

export const industryTemplates = {
  healthcare: {
    name: "Healthcare Service Improvement",
    timeline: "16 weeks",
    problemStatement:
      "Patients experience long referral-to-consult delays and uneven access across partner clinics.",
    objective:
      "Reduce referral-to-consult cycle time by 30% while maintaining quality and compliance outcomes.",
    scopeIn:
      "Digital triage workflow, appointment routing, clinician scheduling integration, patient reminders.",
    scopeOut:
      "Hospital-wide EHR replacement, billing modernization, and workforce contract renegotiation.",
    stakeholders:
      "Clinical operations, IT integration team, compliance office, partner clinic leads, patient advisory panel.",
    risks:
      "Integration timeline slippage, clinical adoption resistance, patient data handling errors.",
    successMetrics:
      "Cycle time reduction, no-show reduction, patient satisfaction score uplift, clinician utilization improvements.",
    communicationPlan:
      "Weekly operations standup, fortnightly clinical governance review, monthly executive dashboard."
  },
  fintech: {
    name: "Fintech Onboarding Modernization",
    timeline: "14 weeks",
    problemStatement:
      "Manual KYC and fragmented onboarding create drop-off and delayed time-to-first-transaction.",
    objective:
      "Improve onboarding completion rate by 20% and reduce activation time to under 24 hours.",
    scopeIn:
      "Identity verification flow redesign, risk scoring integration, guided onboarding journey, analytics instrumentation.",
    scopeOut:
      "Core banking migration, card processing network changes, long-term loyalty redesign.",
    stakeholders:
      "Product, risk, compliance, engineering, fraud operations, customer success.",
    risks:
      "False positives in risk scoring, regulatory interpretation mismatch, third-party vendor reliability.",
    successMetrics:
      "Onboarding completion rate, activation time, fraud-loss ratio, support-ticket reduction.",
    communicationPlan:
      "Twice-weekly delivery sync, weekly risk/compliance checkpoint, monthly board KPI update."
  },
  education: {
    name: "Student Success Platform Rollout",
    timeline: "18 weeks",
    problemStatement:
      "Learners and staff use disconnected systems, reducing visibility into attendance, engagement, and outcomes.",
    objective:
      "Create a unified student success workflow that improves early-intervention response by 40%.",
    scopeIn:
      "Attendance dashboards, intervention alerts, advisor workflows, parent communication integration.",
    scopeOut:
      "Learning content authoring overhaul, HR/payroll systems, campus facilities modernization.",
    stakeholders:
      "Academic leadership, student services, teachers, IT services, guardians, student representatives.",
    risks:
      "Change fatigue in staff, data quality issues from legacy systems, insufficient training coverage.",
    successMetrics:
      "Intervention response time, attendance improvement, retention progression, advisor productivity.",
    communicationPlan:
      "Weekly implementation check-in, bi-weekly educator feedback forum, monthly leadership review."
  },
  sustainability: {
    name: "Net-Zero Operations Program",
    timeline: "24 weeks",
    problemStatement:
      "Limited visibility into emissions sources and supplier impacts slows progress against net-zero commitments.",
    objective:
      "Deliver measurable scope 1 and 2 emissions reduction and establish supplier data reporting standards.",
    scopeIn:
      "Energy optimization pilots, supplier scorecard framework, baseline reporting automation, governance cadence.",
    scopeOut:
      "Full capital infrastructure replacement and global procurement restructuring.",
    stakeholders:
      "Sustainability office, facilities, procurement, finance, key suppliers, executive sponsors.",
    risks:
      "Supplier data delays, baseline inaccuracies, operational disruption during pilot rollouts.",
    successMetrics:
      "Measured emissions reduction, supplier reporting completeness, energy-cost reduction, audit readiness.",
    communicationPlan:
      "Weekly PMO sync, monthly ESG committee briefing, quarterly public reporting prep."
  },
  government: {
    name: "Citizen Services Digital Portal",
    timeline: "20 weeks",
    problemStatement:
      "Residents navigate fragmented legacy systems to access permits, payments, and case updates, resulting in high call volumes and low satisfaction.",
    objective:
      "Launch a unified digital portal that reduces in-person visits by 40% and improves citizen satisfaction scores by 25%.",
    scopeIn:
      "Permit applications, payment processing, case status tracking, accessibility compliance, identity verification integration.",
    scopeOut:
      "Back-office case management re-architecture, inter-agency data sharing agreements, physical office redesign.",
    stakeholders:
      "City manager's office, IT department, permitting division, finance, accessibility coordinator, citizen advisory board.",
    risks:
      "Legacy system integration complexity, accessibility compliance gaps, staff adoption resistance, election-cycle priority shifts.",
    successMetrics:
      "Portal adoption rate, average transaction completion time, call volume reduction, accessibility audit pass rate, citizen satisfaction score.",
    communicationPlan:
      "Bi-weekly steering committee, monthly public progress update, weekly development standup, quarterly council briefing."
  },
  retail: {
    name: "Omnichannel Inventory Optimization",
    timeline: "14 weeks",
    problemStatement:
      "Disconnected inventory systems across stores and warehouses cause stockouts, over-ordering, and missed fulfilment SLAs.",
    objective:
      "Achieve real-time inventory visibility across all channels and reduce stockout incidents by 35%.",
    scopeIn:
      "Inventory data unification, demand forecasting model, store-level replenishment alerts, ship-from-store workflows.",
    scopeOut:
      "Warehouse automation hardware, supplier contract renegotiation, loyalty program redesign.",
    stakeholders:
      "Supply chain leadership, store operations, e-commerce team, merchandising, warehouse managers, technology partners.",
    risks:
      "Data quality inconsistencies across legacy POS systems, forecast model accuracy during seasonal peaks, change management at store level.",
    successMetrics:
      "Stockout rate reduction, order fulfilment speed, inventory carrying cost, forecast accuracy percentage.",
    communicationPlan:
      "Weekly cross-functional sync, bi-weekly merchandising review, monthly executive dashboard, quarterly vendor alignment."
  },
  manufacturing: {
    name: "Predictive Maintenance Implementation",
    timeline: "20 weeks",
    problemStatement:
      "Unplanned equipment downtime causes production delays, quality defects, and excessive maintenance spend.",
    objective:
      "Reduce unplanned downtime by 50% through sensor-driven predictive maintenance on critical production lines.",
    scopeIn:
      "IoT sensor deployment on priority equipment, data pipeline and analytics platform, alert and escalation workflows, technician mobile interface.",
    scopeOut:
      "Full factory floor sensor coverage, ERP replacement, robotics integration, workforce scheduling overhaul.",
    stakeholders:
      "Plant manager, maintenance engineering, production supervisors, IT/OT integration team, equipment vendors, quality assurance.",
    risks:
      "Sensor calibration and data noise, IT/OT network security concerns, technician training gaps, vendor lock-in on analytics platform.",
    successMetrics:
      "Unplanned downtime reduction, mean time between failures, maintenance cost per unit, first-time fix rate.",
    communicationPlan:
      "Daily production floor check-in, weekly engineering review, bi-weekly leadership update, monthly vendor performance review."
  },
  logistics: {
    name: "Last-Mile Delivery Optimization",
    timeline: "16 weeks",
    problemStatement:
      "Rising delivery costs and inconsistent ETAs erode margins and customer trust in last-mile operations.",
    objective:
      "Reduce last-mile delivery cost per parcel by 20% while improving on-time delivery rate to 95%.",
    scopeIn:
      "Route optimization engine, real-time driver tracking, dynamic ETA notifications, delivery exception handling workflows.",
    scopeOut:
      "Fleet vehicle procurement, warehouse sortation redesign, international shipping operations.",
    stakeholders:
      "Logistics operations, fleet management, customer experience team, technology, finance, third-party carrier partners.",
    risks:
      "Route optimization accuracy in dense urban areas, driver adoption of new tools, carrier API reliability, peak-season scalability.",
    successMetrics:
      "Cost per delivery, on-time delivery rate, customer delivery satisfaction, route efficiency ratio, exception resolution time.",
    communicationPlan:
      "Daily ops standup, weekly route performance review, bi-weekly carrier sync, monthly executive logistics report."
  },
  media: {
    name: "Content Monetization Platform",
    timeline: "18 weeks",
    problemStatement:
      "Ad revenue decline and fragmented subscription models limit content monetization and audience growth.",
    objective:
      "Launch an integrated monetization platform that increases average revenue per user by 30% within six months.",
    scopeIn:
      "Subscription tier management, ad placement optimization, content paywall logic, analytics dashboard, payment integration.",
    scopeOut:
      "Content creation tooling, editorial workflow overhaul, social media distribution strategy, brand partnership negotiations.",
    stakeholders:
      "Revenue operations, editorial leadership, product team, ad sales, engineering, audience development, finance.",
    risks:
      "Subscriber churn during paywall rollout, ad-blocker impact on revenue projections, payment gateway reliability, editorial resistance to gating content.",
    successMetrics:
      "Average revenue per user, subscriber conversion rate, ad fill rate, paywall pass-through rate, churn rate.",
    communicationPlan:
      "Weekly product sprint review, bi-weekly revenue ops sync, monthly editorial alignment, quarterly board revenue update."
  },
  construction: {
    name: "Digital Project Tracking System",
    timeline: "16 weeks",
    problemStatement:
      "Paper-based progress tracking and siloed communication between sites, contractors, and project offices cause schedule overruns and cost disputes.",
    objective:
      "Digitize site progress tracking and reduce schedule variance by 25% across active projects.",
    scopeIn:
      "Mobile progress capture app, photo documentation workflow, daily log automation, contractor portal, schedule dashboard.",
    scopeOut:
      "BIM modelling platform migration, procurement system overhaul, heavy equipment fleet management.",
    stakeholders:
      "Construction managers, site supervisors, project controls, subcontractors, safety officers, client representatives.",
    risks:
      "Low digital literacy on-site, intermittent connectivity at remote sites, contractor reluctance to adopt new reporting, data migration from legacy logs.",
    successMetrics:
      "Schedule variance reduction, daily log completion rate, dispute resolution time, rework incidence rate.",
    communicationPlan:
      "Daily site standup, weekly project controls review, bi-weekly client update, monthly executive portfolio review."
  }
};


export const FIELDS = Object.freeze(Object.keys(initialForm));

export const FIELD_LABELS = Object.freeze({
  projectName: "Project name",
  sponsor: "Sponsor",
  projectManager: "Project manager",
  problemStatement: "Problem statement",
  objective: "Objective",
  scopeIn: "In scope",
  scopeOut: "Out of scope",
  timeline: "Delivery window",
  budget: "Budget envelope",
  stakeholders: "Key stakeholders",
  risks: "Risks and mitigation",
  successMetrics: "Success metrics",
  communicationPlan: "Communication and governance"
});

export const FIELD_MAX = 4000;

export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

/** Return a form containing exactly the known fields, as trimmed strings. */
export function normalizeForm(form = {}) {
  const out = {};
  for (const key of FIELDS) {
    const value = form[key] ?? initialForm[key];
    out[key] = String(value ?? "").slice(0, FIELD_MAX);
  }
  return out;
}

export function setField(form, key, value) {
  if (!FIELDS.includes(key)) {
    throw new ValidationError(`Unknown field "${key}". Fields: ${FIELDS.join(", ")}`);
  }
  return { ...normalizeForm(form), [key]: String(value ?? "").slice(0, FIELD_MAX) };
}

/**
 * Apply an industry template. Fields the user has already filled are kept unless
 * `overwrite` is true. (The original web version spread the template over the form,
 * which replaced the user's text and leaked a stray `name` key into the form.)
 */
export function applyIndustryTemplate(form, templateKey, { overwrite = false } = {}) {
  const template = industryTemplates[templateKey];
  if (!template) {
    throw new ValidationError(`Unknown template "${templateKey}". Templates: ${Object.keys(industryTemplates).join(", ")}`);
  }
  const current = normalizeForm(form);
  const { name, ...fields } = template;
  const next = { ...current };
  const isBlankOrDefault = (key) => !current[key].trim() || current[key] === initialForm[key];
  if (overwrite || !current.projectName.trim()) next.projectName = name;
  for (const [key, value] of Object.entries(fields)) {
    if (FIELDS.includes(key) && (overwrite || isBlankOrDefault(key))) next[key] = value;
  }
  return next;
}

export function completionScore(form) {
  const f = normalizeForm(form);
  const filled = FIELDS.filter((key) => f[key].trim().length > 0).length;
  return Math.round((filled / FIELDS.length) * 100);
}

export function buildCharter(form, profile, { date = new Date() } = {}) {
  const f = normalizeForm(form);
  const today = new Date(date).toLocaleDateString("en-GB");
  const tone = profile?.tone ?? "Professional and outcome-focused";
  return `# Project Charter: ${f.projectName || "Untitled Project"}

## 1. Charter Summary
- **Date:** ${today}
- **Sponsor:** ${f.sponsor || "TBD"}
- **Project Manager:** ${f.projectManager || "TBD"}
- **Delivery Window:** ${f.timeline || "TBD"}
- **Budget Envelope:** ${f.budget || "TBD"}

## 2. Problem Statement
${f.problemStatement || "Define the current pain point, user impact, and business urgency."}

## 3. Project Objective
${f.objective || "Describe the measurable objective this project will achieve."}

## 4. Scope
### In Scope
${f.scopeIn || "List key deliverables, process changes, or systems included."}

### Out of Scope
${f.scopeOut || "List exclusions to avoid ambiguity and scope creep."}

## 5. Key Stakeholders
${f.stakeholders || "Identify teams, approvers, impacted users, and external partners."}

## 6. Risks and Mitigation
${f.risks || profile?.risks || "Document top risks and expected mitigation actions."}

## 7. Success Metrics
${f.successMetrics || "Define 3-5 measurable outcomes and target values."}

## 8. Communication and Governance
${f.communicationPlan || profile?.communicationPlan || "Specify cadence, channels, and owners."}

## 9. Working Tone
${tone}
`;
}

// ---------------------------------------------------------------------------
// Quality review — catches the gaps that let scope creep in later.
// ---------------------------------------------------------------------------

const VAGUE = /\b(etc\.?|and so on|and more|as needed|as required|tbd|tbc|various|any other|including but not limited to|where possible|if time allows|nice to have|improve(d)? (things|processes)|optimi[sz]e everything)\b/gi;
const MEASURABLE = /(\d+(\.\d+)?\s?(%|percent|days?|weeks?|months?|hours?|mins?|minutes?|k\b|m\b|£|\$|€|x\b|points?|users?|tickets?)|[£$€]\s?\d|\bby (q[1-4]|\d{4}|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*|\b(from|to) \d|\b(zero|nil)\b)/i;
const MITIGATION = /\b(mitigat\w*|by |via |through |contingenc\w*|fallback|plan b|monitor\w*|escalat\w*|weekly|early|pilot|phased|buffer|owner)\b/i;

function splitItems(text) {
  return String(text ?? "")
    .split(/\n|;|•|(?<=\.)\s+(?=[A-Z])|,(?![^()]*\))/)
    .map((s) => s.replace(/^[-*\d.)\s]+/, "").trim())
    .filter((s) => s.length > 2);
}

/**
 * Review a charter form. Returns { score, grade, findings[] } where each finding is
 * { severity: "blocker" | "warning" | "tip", field, message }.
 * Deterministic and explainable; the agent adds judgement on top.
 */
export function reviewCharter(form) {
  const f = normalizeForm(form);
  const findings = [];
  const add = (severity, field, message) => findings.push({ severity, field, message });

  const required = ["projectName", "sponsor", "problemStatement", "objective", "scopeIn", "scopeOut", "successMetrics"];
  for (const key of required) {
    if (!f[key].trim()) add("blocker", key, `${FIELD_LABELS[key]} is empty.`);
  }
  if (!f.projectManager.trim()) add("warning", "projectManager", "No project manager named.");
  if (!f.budget.trim()) add("warning", "budget", "No budget envelope — sponsors cannot approve an unbounded charter.");
  if (!f.stakeholders.trim()) add("warning", "stakeholders", "No stakeholders listed.");
  if (!f.risks.trim()) add("warning", "risks", "No risks recorded.");
  if (!f.communicationPlan.trim()) add("warning", "communicationPlan", "No governance cadence or decision forum defined.");

  if (f.objective.trim() && !MEASURABLE.test(f.objective)) {
    add("warning", "objective", "Objective has no measurable target (number, %, date or amount).");
  }

  const metrics = splitItems(f.successMetrics);
  if (f.successMetrics.trim()) {
    const measurable = metrics.filter((m) => MEASURABLE.test(m));
    if (metrics.length < 3) add("tip", "successMetrics", `Only ${metrics.length} success metric(s); 3–5 is typical.`);
    if (metrics.length > 7) add("tip", "successMetrics", `${metrics.length} metrics — consider trimming to the 3–5 that decide success.`);
    if (measurable.length < metrics.length) {
      add("warning", "successMetrics", `${metrics.length - measurable.length} of ${metrics.length} metric(s) lack a target value or baseline.`);
    }
  }

  if (f.scopeIn.trim() && f.scopeOut.trim()) {
    const inItems = splitItems(f.scopeIn).map((s) => s.toLowerCase());
    const overlap = splitItems(f.scopeOut).filter((o) => inItems.some((i) => i === o.toLowerCase()));
    if (overlap.length) add("blocker", "scopeOut", `Listed as both in and out of scope: ${overlap.join("; ")}.`);
  }
  if (f.scopeIn.trim() && splitItems(f.scopeOut).length < 2) {
    add("warning", "scopeOut", "Fewer than two explicit exclusions — thin out-of-scope lists are the commonest source of scope creep.");
  }

  const risks = splitItems(f.risks);
  if (risks.length && !risks.some((r) => MITIGATION.test(r))) {
    add("warning", "risks", "Risks are listed without mitigations or owners.");
  }

  for (const key of FIELDS) {
    const hits = [...new Set((f[key].match(VAGUE) ?? []).map((h) => h.toLowerCase()))];
    if (hits.length) add(key === "scopeIn" || key === "objective" ? "warning" : "tip", key, `Vague wording: ${hits.map((h) => `"${h}"`).join(", ")}.`);
  }

  const weights = { blocker: 15, warning: 6, tip: 2 };
  const score = Math.max(0, 100 - findings.reduce((sum, item) => sum + weights[item.severity], 0));
  const blockers = findings.filter((x) => x.severity === "blocker").length;
  const grade = blockers ? "Not ready" : score >= 85 ? "Ready for sponsor review" : score >= 65 ? "Nearly ready" : "Needs work";
  const order = { blocker: 0, warning: 1, tip: 2 };
  findings.sort((a, b) => order[a.severity] - order[b.severity]);
  return { score, grade, completion: completionScore(f), findings };
}

export function diffForms(before, after) {
  const a = normalizeForm(before);
  const b = normalizeForm(after);
  return FIELDS.filter((key) => a[key] !== b[key]).map((key) => ({ field: key, before: a[key], after: b[key] }));
}

/** Same payload shape as the web app's "Export JSON". */
export function exportPayload({ form, preset, profile, date = new Date() }) {
  const f = normalizeForm(form);
  return {
    generatedAt: new Date(date).toISOString(),
    preset,
    completionScore: completionScore(f),
    form: f,
    charter: buildCharter(f, profile, { date })
  };
}
