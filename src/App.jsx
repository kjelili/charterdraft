import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf";
// Templates, charter builder and review rules are shared with the agent skill.
import {
  applyIndustryTemplate as applyTemplateToForm,
  buildCharter,
  completionScore as computeCompletion,
  industryTemplates,
  initialForm,
  presets,
  reviewCharter
} from "../skill/charterdraft/scripts/lib/core.mjs";

const draftStorageKey = "project-charter-draftsman-history-v1";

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

  const completionScore = useMemo(() => computeCompletion(form), [form]);
  const review = useMemo(() => reviewCharter(form), [form]);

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
    if (!industryTemplates[activeIndustryTemplate]) return;
    // Fills empty fields only, so a template never overwrites what the user typed.
    setForm((prev) => applyTemplateToForm(prev, activeIndustryTemplate));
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

            <details className="charter-review" open={review.findings.some((f) => f.severity === "blocker")}>
              <summary>
                Charter check: {review.score}/100 · {review.grade}
              </summary>
              {review.findings.length === 0 ? (
                <p>No issues found.</p>
              ) : (
                <ul>
                  {review.findings.map((f, i) => (
                    <li key={`${f.field}-${i}`} className={`finding finding-${f.severity}`}>
                      <strong>{f.severity}</strong> {f.message}
                    </li>
                  ))}
                </ul>
              )}
            </details>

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
