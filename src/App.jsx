import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf";

const initialForm = {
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

const presets = {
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

const industryTemplates = {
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

const draftStorageKey = "project-charter-draftsman-history-v1";

function buildCharter(form, profile) {
  const today = new Date().toLocaleDateString();
  const tone = profile?.tone ?? "Professional and outcome-focused";
  return `# Project Charter: ${form.projectName || "Untitled Project"}

## 1. Charter Summary
- **Date:** ${today}
- **Sponsor:** ${form.sponsor || "TBD"}
- **Project Manager:** ${form.projectManager || "TBD"}
- **Delivery Window:** ${form.timeline || "TBD"}
- **Budget Envelope:** ${form.budget || "TBD"}

## 2. Problem Statement
${form.problemStatement || "Define the current pain point, user impact, and business urgency."}

## 3. Project Objective
${form.objective || "Describe the measurable objective this project will achieve."}

## 4. Scope
### In Scope
${form.scopeIn || "List key deliverables, process changes, or systems included."}

### Out of Scope
${form.scopeOut || "List exclusions to avoid ambiguity and scope creep."}

## 5. Key Stakeholders
${form.stakeholders || "Identify teams, approvers, impacted users, and external partners."}

## 6. Risks and Mitigation
${form.risks || profile?.risks || "Document top risks and expected mitigation actions."}

## 7. Success Metrics
${form.successMetrics || "Define 3-5 measurable outcomes and target values."}

## 8. Communication and Governance
${form.communicationPlan || profile?.communicationPlan || "Specify cadence, channels, and owners."}

## 9. Working Tone
${tone}
`;
}

function downloadFile(name, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [activePreset, setActivePreset] = useState("enterprise");
  const [activeIndustryTemplate, setActiveIndustryTemplate] = useState("healthcare");
  const [form, setForm] = useState(initialForm);
  const [showWorkspace, setShowWorkspace] = useState(false);
  const [draftHistory, setDraftHistory] = useState([]);
  const [selectedDraftId, setSelectedDraftId] = useState("");

  const charter = useMemo(
    () => buildCharter(form, presets[activePreset]),
    [form, activePreset]
  );

  const completionScore = useMemo(() => {
    const values = Object.values(form);
    const filled = values.filter((v) => v.trim().length > 0).length;
    return Math.round((filled / values.length) * 100);
  }, [form]);

  const onFieldChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(draftStorageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        setDraftHistory(parsed);
      }
    } catch (_error) {
      // Ignore malformed storage and let the user continue with a clean state.
    }
  }, []);

  const persistHistory = (nextHistory) => {
    setDraftHistory(nextHistory);
    localStorage.setItem(draftStorageKey, JSON.stringify(nextHistory));
  };

  const saveDraftVersion = () => {
    const now = new Date();
    const version = {
      id: String(now.getTime()),
      label: form.projectName || "Untitled Project",
      savedAt: now.toISOString(),
      preset: activePreset,
      industryTemplate: activeIndustryTemplate,
      form
    };
    const nextHistory = [version, ...draftHistory].slice(0, 20);
    persistHistory(nextHistory);
    setSelectedDraftId(version.id);
  };

  const loadSelectedDraft = () => {
    const item = draftHistory.find((d) => d.id === selectedDraftId);
    if (!item) return;
    setActivePreset(item.preset || "enterprise");
    setActiveIndustryTemplate(item.industryTemplate || "healthcare");
    setForm({ ...initialForm, ...item.form });
  };

  const deleteSelectedDraft = () => {
    if (!selectedDraftId) return;
    const nextHistory = draftHistory.filter((d) => d.id !== selectedDraftId);
    persistHistory(nextHistory);
    setSelectedDraftId("");
  };

  const applyIndustryTemplate = () => {
    const template = industryTemplates[activeIndustryTemplate];
    if (!template) return;
    setForm((prev) => ({
      ...prev,
      projectName: prev.projectName || template.name,
      ...template
    }));
  };

  const exportMarkdown = () => {
    const name = `${(form.projectName || "project-charter").toLowerCase().replace(/\s+/g, "-")}.md`;
    downloadFile(name, charter, "text/markdown;charset=utf-8");
  };

  const exportJson = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      preset: activePreset,
      completionScore,
      form,
      charter
    };
    const name = `${(form.projectName || "project-charter").toLowerCase().replace(/\s+/g, "-")}.json`;
    downloadFile(name, JSON.stringify(payload, null, 2), "application/json");
  };

  const exportPdf = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "a4"
    });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const leftPadding = 40;
    const topPadding = 50;
    const maxWidth = pageWidth - leftPadding * 2;
    const lineHeight = 18;
    let y = topPadding;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const lines = doc.splitTextToSize(charter, maxWidth);
    for (const line of lines) {
      if (y > pageHeight - topPadding) {
        doc.addPage();
        y = topPadding;
      }
      doc.text(line, leftPadding, y);
      y += lineHeight;
    }

    const name = `${(form.projectName || "project-charter").toLowerCase().replace(/\s+/g, "-")}.pdf`;
    doc.save(name);
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="top-bar-left">
          {showWorkspace && (
            <button
              className="back-btn"
              onClick={() => setShowWorkspace(false)}
              aria-label="Back to homepage"
              title="Back to homepage"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
          <p className="brand">Project Charter Draftsman</p>
        </div>
        <button className="ghost-btn" onClick={() => setShowWorkspace((s) => !s)}>
          {showWorkspace ? "View Landing" : "Open Workspace"}
        </button>
      </header>

      {!showWorkspace ? (
        <main className="landing">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="hero"
          >
            <p className="eyebrow">Project Planning, Elevated</p>
            <h1>Draft board-ready project charters in minutes.</h1>
            <p className="hero-copy">
              Built for product, operations, and delivery teams that need a simple
              workflow at first glance, but powerful control for daily use.
            </p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => setShowWorkspace(true)}>
                Start Drafting
              </button>
              <a className="secondary-link" href="#features">
                See Features
              </a>
            </div>
          </motion.div>

          <section id="features" className="feature-grid">
            <article>
              <h3>Guided Inputs</h3>
              <p>Structured prompts keep teams aligned and reduce rework.</p>
            </article>
            <article>
              <h3>Live Charter Output</h3>
              <p>Generate and edit a complete charter in real time.</p>
            </article>
            <article>
              <h3>Export Ready</h3>
              <p>Download charter files as Markdown, JSON, or PDF for handoff.</p>
            </article>
          </section>
        </main>
      ) : (
        <main className="workspace">
          <section className="panel form-panel">
            <div className="panel-head">
              <h2>Draft Settings</h2>
              <p>{completionScore}% complete</p>
            </div>

            <label>
              Industry template
              <div className="control-row">
                <select
                  value={activeIndustryTemplate}
                  onChange={(e) => setActiveIndustryTemplate(e.target.value)}
                >
                  <option value="healthcare">Healthcare</option>
                  <option value="fintech">Fintech</option>
                  <option value="education">Education</option>
                  <option value="sustainability">Sustainability</option>
                  <option value="government">Government</option>
                  <option value="retail">Retail</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="logistics">Logistics</option>
                  <option value="media">Media &amp; Publishing</option>
                  <option value="construction">Construction</option>
                </select>
                <button className="secondary-btn" onClick={applyIndustryTemplate}>
                  Apply Template
                </button>
              </div>
            </label>

            <label>
              Business profile
              <select
                value={activePreset}
                onChange={(e) => setActivePreset(e.target.value)}
              >
                <option value="startup">Startup</option>
                <option value="enterprise">Enterprise</option>
                <option value="nonprofit">Nonprofit</option>
              </select>
            </label>

            <label>
              Saved draft versions
              <div className="control-row">
                <select
                  value={selectedDraftId}
                  onChange={(e) => setSelectedDraftId(e.target.value)}
                >
                  <option value="">Select saved version</option>
                  {draftHistory.map((draft) => (
                    <option key={draft.id} value={draft.id}>
                      {new Date(draft.savedAt).toLocaleString()} - {draft.label}
                    </option>
                  ))}
                </select>
                <button className="secondary-btn" onClick={loadSelectedDraft}>
                  Load
                </button>
                <button className="secondary-btn danger-btn" onClick={deleteSelectedDraft}>
                  Delete
                </button>
                <button className="primary-btn" onClick={saveDraftVersion}>
                  Save Version
                </button>
              </div>
            </label>

            <label>
              Project name
              <input
                value={form.projectName}
                onChange={(e) => onFieldChange("projectName", e.target.value)}
                placeholder="e.g. Multi-Clinic Telehealth Rollout"
              />
            </label>

            <div className="split">
              <label>
                Sponsor
                <input
                  value={form.sponsor}
                  onChange={(e) => onFieldChange("sponsor", e.target.value)}
                  placeholder="Name / leadership role"
                />
              </label>
              <label>
                Project manager
                <input
                  value={form.projectManager}
                  onChange={(e) =>
                    onFieldChange("projectManager", e.target.value)
                  }
                  placeholder="Owner"
                />
              </label>
            </div>

            <div className="split">
              <label>
                Timeline
                <input
                  value={form.timeline}
                  onChange={(e) => onFieldChange("timeline", e.target.value)}
                />
              </label>
              <label>
                Budget
                <input
                  value={form.budget}
                  onChange={(e) => onFieldChange("budget", e.target.value)}
                  placeholder="$250,000"
                />
              </label>
            </div>

            <label>
              Problem statement
              <textarea
                value={form.problemStatement}
                onChange={(e) => onFieldChange("problemStatement", e.target.value)}
                rows={3}
              />
            </label>

            <label>
              Objective
              <textarea
                value={form.objective}
                onChange={(e) => onFieldChange("objective", e.target.value)}
                rows={3}
              />
            </label>

            <div className="split">
              <label>
                In scope
                <textarea
                  value={form.scopeIn}
                  onChange={(e) => onFieldChange("scopeIn", e.target.value)}
                  rows={3}
                />
              </label>
              <label>
                Out of scope
                <textarea
                  value={form.scopeOut}
                  onChange={(e) => onFieldChange("scopeOut", e.target.value)}
                  rows={3}
                />
              </label>
            </div>

            <label>
              Stakeholders
              <textarea
                value={form.stakeholders}
                onChange={(e) => onFieldChange("stakeholders", e.target.value)}
                rows={2}
              />
            </label>

            <label>
              Risks and mitigations
              <textarea
                value={form.risks}
                onChange={(e) => onFieldChange("risks", e.target.value)}
                rows={3}
              />
            </label>

            <label>
              Success metrics
              <textarea
                value={form.successMetrics}
                onChange={(e) => onFieldChange("successMetrics", e.target.value)}
                rows={2}
              />
            </label>

            <label>
              Communication plan
              <textarea
                value={form.communicationPlan}
                onChange={(e) =>
                  onFieldChange("communicationPlan", e.target.value)
                }
                rows={2}
              />
            </label>
          </section>

          <section className="panel output-panel">
            <div className="panel-head">
              <h2>Generated Charter</h2>
              <div className="button-row">
                <button className="secondary-btn" onClick={exportJson}>
                  Export JSON
                </button>
                <button className="secondary-btn" onClick={exportPdf}>
                  Export PDF
                </button>
                <button className="primary-btn" onClick={exportMarkdown}>
                  Export Markdown
                </button>
              </div>
            </div>
            <pre>{charter}</pre>
          </section>
        </main>
      )}

      <footer className="site-footer">
        <p>Project Charter Draftsman &mdash; Draft, refine, and export professional project charters.</p>
      </footer>
    </div>
  );
}
