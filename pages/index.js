import Head from "next/head";
import { useState, useEffect, useRef } from "react";
import {
  ALL_FILES_FOLDER,
  REPORT_PDF,
  LEAD_FINAL_EXPENSE,
  LEAD_IUL,
  LEAD_MORTGAGE,
  LEAD_PRIVATE_HEALTH,
  LEAD_METHODOLOGY_PDF,
  GHL_SMS_WORKFLOW,
  GHL_SUBACCOUNTS,
  GHL_SUPPORT_CONTEXT,
  GHL_SVG_DIAGRAM,
  GEORGIA_ACTION_LISTS,
  GEORGIA_DOB_AUDIT,
  GEORGIA_PLAYBOOK,
  AUTH_UPDATE_XLSX,
  CMS_PROGRESS_XLSX,
  SHERPA_BOT_GUIDE,
  SHERPA_NCD_GUIDE,
  SHERPA_WORKFLOW,
  PC_AUTO_GUIDE_PDF,
  PC_COMPREHENSIVE_HTML,
  PERFORMTRACK_PPTX,
  ORGANIZE_LEADS_PY,
} from "../fileLinks";

const KPI_METRICS = [
  { value: "10+", label: "Deliverables Completed" },
  { value: "6,051", label: "Authorizations Enriched" },
  { value: "4", label: "States Covered" },
  { value: "70%+", label: "Lookup Time Reduction" },
  { value: "12,696", label: "Client Records Deduplicated" },
  { value: "16+", label: "Setters Being Onboarded" },
];

const COMPLETED = [
  {
    id: "3.1",
    title: "AI-Powered Cross-Selling Lead Lists",
    tag: "Lead Generation",
    summary:
      "AI-generated cross-selling lead lists built from 12,696 deduplicated client records across 23 agent spreadsheets, segmented by product category.",
    bullets: [
      "Deduplicated and standardized 23 agent spreadsheets into a single master database",
      "AI-classified each client into cross-sell categories: Final Expense, IUL, Mortgage Protection, Private Healthcare",
      "Generated department-specific lead lists with client context and recommended pitch",
      "Documented full methodology and assumptions in a supporting PDF report",
    ],
    files: [
      { name: "Lead List — Final Expense.xlsx", url: LEAD_FINAL_EXPENSE, icon: "📄" },
      { name: "Lead List — IUL.xlsx", url: LEAD_IUL, icon: "📄" },
      { name: "Lead List — Mortgage Protection.xlsx", url: LEAD_MORTGAGE, icon: "📄" },
      { name: "Lead List — Private Healthcare.xlsx", url: LEAD_PRIVATE_HEALTH, icon: "📄" },
      { name: "Methodology Report.pdf", url: LEAD_METHODOLOGY_PDF, icon: "📋" },
    ],
  },
  {
    id: "3.2",
    title: "GoHighLevel (GHL) Architecture & Implementation",
    tag: "CRM",
    summary:
      "Complete GoHighLevel CRM architecture designed for a 16+ setter team, covering sub-account structure, workflow automation, and SMS compliance.",
    bullets: [
      "Designed multi-department sub-account structure for the full agent team",
      "Built SMS workflow automation playbook for compliant lead outreach",
      "Produced a GHL Sub-Account Setup Checklist for onboarding",
      "Documented all configuration decisions and platform notes in the GHL Support Context file",
    ],
    files: [
      { name: "GHL SMS Workflow.pdf", url: GHL_SMS_WORKFLOW, icon: "📋" },
      { name: "Sub-Accounts Checklist.pdf", url: GHL_SUBACCOUNTS, icon: "📋" },
      { name: "GHL Support Context.md", url: GHL_SUPPORT_CONTEXT, icon: "📝" },
    ],
  },
  {
    id: "3.3",
    title: "Georgia Agency Data Audit & Enrichment",
    tag: "Data",
    summary:
      "Full data audit and enrichment of a Georgia-based agency client database, including DOB validation, segmentation, and a growth strategy playbook.",
    bullets: [
      "Audited and cleaned the Georgia Agency client spreadsheet",
      "Validated dates of birth and flagged records with critical gaps",
      "Segmented clients into action lists by renewal priority and upsell potential",
      "Produced a Growth Strategy Playbook tailored to the Georgia portfolio",
    ],
    files: [
      { name: "Georgia — Action Lists by Segment.xlsx", url: GEORGIA_ACTION_LISTS, icon: "📄" },
      { name: "Georgia — DOB Audit Report.pdf", url: GEORGIA_DOB_AUDIT, icon: "📋" },
      { name: "Georgia — Growth Strategy Playbook.docx", url: GEORGIA_PLAYBOOK, icon: "📝" },
    ],
  },
  {
    id: "3.4",
    title: "Authorizations Data Enrichment — Phase 1",
    tag: "Automation",
    summary:
      "Phase 1 of the HealthSherpa authorization enrichment project: 6,051 consumer records processed across 4 states using the Sherpa Claudio automation bot.",
    bullets: [
      "Deployed the Sherpa Claudio bot to look up 6,051 ACA authorizations",
      "Batch-processed consumers in groups of 30 across FL, TX, IL, and GA",
      "Exported results to structured spreadsheets with JSON backup",
      "Identified authorization gaps and flagged priority follow-up cases",
    ],
    files: [
      { name: "Authorizations Update.xlsx", url: AUTH_UPDATE_XLSX, icon: "📄" },
      { name: "CMS Progress Update.xlsx", url: CMS_PROGRESS_XLSX, icon: "📄" },
    ],
  },
  {
    id: "3.5",
    title: "P&C Insurance Training Guides",
    tag: "Training",
    summary:
      "Comprehensive AI-generated training guides for the new Property & Casualty department, covering auto insurance fundamentals and licensing preparation.",
    bullets: [
      "Produced a deep-dive Auto Insurance guide covering coverage types, underwriting, and sales techniques",
      "Created a comprehensive P&C Insurance overview for the broader department launch",
      "Formatted as interactive HTML guides for easy team distribution",
      "Designed to prepare agents for state P&C licensing exams",
    ],
    files: [
      { name: "Auto Insurance Deep-Dive Guide.pdf", url: PC_AUTO_GUIDE_PDF, icon: "📋" },
      { name: "P&C Insurance Comprehensive Guide", url: PC_COMPREHENSIVE_HTML, icon: "🌐" },
    ],
  },
  {
    id: "3.6",
    title: "GHL Lead Organization & SMS Workflows",
    tag: "CRM",
    summary:
      "Python script and workflow design for organizing all lead data into the correct GHL sub-accounts by state, agent, and product line.",
    bullets: [
      "Developed a Python script to sort and map leads by state into GHL sub-accounts",
      "Designed safe SMS outreach workflows compliant with TCPA regulations",
      "Created SVG workflow diagram for visual reference during setup",
      "Prepared all lead files for bulk import into GHL once access is restored",
    ],
    files: [
      { name: "organize_leads_by_state.py", url: ORGANIZE_LEADS_PY, icon: "🐍" },
      { name: "GHL SMS Safe Workflow Diagram.svg", url: GHL_SVG_DIAGRAM, icon: "🖼️" },
    ],
  },
  {
    id: "3.7",
    title: "Telephony Cost Analysis",
    tag: "Operations",
    summary:
      "Strategic analysis of the company's telephony stack (RingCentral), evaluating cost efficiency and integration opportunities with GHL and AI voice agents.",
    bullets: [
      "Audited current RingCentral plan usage and per-agent cost structure",
      "Evaluated compatibility with GHL's native calling and third-party AI voice tools",
      "Identified potential telephony savings through plan optimization",
      "Documented findings and recommendations for leadership review",
    ],
    files: [],
  },
  {
    id: "3.8",
    title: "Agent Performance Tracker App",
    tag: "Product",
    summary:
      "A custom-built web application for tracking agent KPIs in real time, with dashboard views per agent and management-level roll-up reporting.",
    bullets: [
      "Designed full product specification and architecture for PerformTrack NCD",
      "Built interactive prototype with per-agent KPI dashboards",
      "Includes daily dial counts, appointments set, conversions, and goal tracking",
      "Planned for full deployment post-GHL onboarding to feed CRM data automatically",
    ],
    files: [
      { name: "PerformTrack NCD Plan.pptx", url: PERFORMTRACK_PPTX, icon: "📊" },
    ],
  },
];

const IN_PROGRESS = [
  {
    id: "4.1",
    title: "HealthSherpa Automation Bot (Sherpa Claudio)",
    tag: "Automation",
    progress: 65,
    summary:
      "An AI-assisted Python automation bot that performs HealthSherpa enrollment lookups at scale, eliminating manual data entry for authorization audits.",
    bullets: [
      "Built with a Python script co-developed using Claude Code and OpenAI Codex",
      "Uses browser automation via JavaScript injection to handle React-controlled forms",
      "Handles state dropdown selection, consent checkboxes, and multi-step submission",
      "Supports batch processing of 30 consumers per run with automatic JSON storage and Excel export",
      "Reduces per-consumer lookup time from ~3 minutes manual to under 90 seconds",
    ],
    files: [
      { name: "HealthSherpa Bot Guide.pdf", url: SHERPA_BOT_GUIDE, icon: "📋" },
      { name: "HealthSherpa Bot NCD Guide.pdf", url: SHERPA_NCD_GUIDE, icon: "📋" },
      { name: "Lookup Workflow.pdf", url: SHERPA_WORKFLOW, icon: "📋" },
    ],
  },
  {
    id: "4.2",
    title: "Authorizations Enrichment — Phase 2",
    tag: "Automation",
    progress: 30,
    summary:
      "Continuation of the authorization enrichment effort, targeting remaining agent portfolios and ensuring complete ACA authorization data across all 16+ agents.",
    bullets: [
      "Expanding bot processing to the remaining agents not covered in Phase 1",
      "Adding automated error-handling and retry logic for failed lookups",
      "Integrating output directly into GHL contacts upon sub-account setup",
      "Target: full authorization data coverage for all clients in the master database",
    ],
    files: [
      { name: "CMS Progress Update.xlsx", url: CMS_PROGRESS_XLSX, icon: "📄" },
    ],
  },
  {
    id: "4.3",
    title: "GHL Account Recovery & Full Deployment",
    tag: "CRM",
    progress: 20,
    summary:
      "Systematic audit and recovery of Agency Owner permissions in GHL, followed by full deployment of the designed CRM architecture across all sub-accounts.",
    bullets: [
      "Conducting a thorough review of the account's existing workflow and automation structure",
      "Coordinating with GHL Support to reconcile backend permission levels",
      "Reinstating full administrative visibility and staff management access",
      "Once restored: importing all lead lists, configuring department architecture, and onboarding 16+ setters",
    ],
    files: [
      { name: "GHL Support Context.md", url: GHL_SUPPORT_CONTEXT, icon: "📝" },
    ],
  },
  {
    id: "4.4",
    title: "GHL Voice AI Integration",
    tag: "AI",
    progress: 15,
    summary:
      "Research and options guide exploring the integration of AI voice agents into GHL for automated calling, lead qualification, and appointment setting.",
    bullets: [
      "Evaluating AI voice platforms compatible with the existing RingCentral + GHL stack",
      "Assessing cost implications and ROI for AI-driven appointment setting",
      "Drafting integration playbook for Voice AI deployment",
      "Target: reduce manual calling load on setters for cold/warm follow-up sequences",
    ],
    files: [],
  },
];

const FUTURE = [
  {
    title: "Medellin Office Launch",
    description: "Stand up a second appointment setting office in Medellin, Colombia, fully integrated with GHL and performance tracking from day one.",
  },
  {
    title: "P&C Department Activation",
    description: "Launch the Property & Casualty sales department using training materials and lead lists already developed, targeting cross-sell from the existing ACA client base.",
  },
  {
    title: "AI Voice Agent Deployment",
    description: "Deploy a fully automated AI calling agent for warm lead outreach, appointment confirmation, and after-hours follow-up sequences.",
  },
  {
    title: "Full CRM Automation",
    description: "Complete GHL onboarding with automated pipelines, smart follow-up sequences, and real-time performance dashboards for all 16+ setters.",
  },
];

function KPICard({ value, label, index }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`rounded-2xl p-6 border text-center transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{
        background: "linear-gradient(165deg, rgba(20,27,44,0.96), rgba(14,19,31,0.94))",
        borderColor: "#25304a",
        transitionDelay: `${index * 100}ms`,
      }}
    >
      <div className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-3">Metric</div>
      <div className="text-4xl font-extrabold kpi-number mb-2">{value}</div>
      <div className="text-sm text-slate-300 font-medium">{label}</div>
    </div>
  );
}

function FileChip({ file }) {
  return (
    <a
      href={file.url}
      target="_blank"
      rel="noopener noreferrer"
      className="file-chip inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-slate-300 text-xs font-medium hover:text-slate-100"
      style={{ backgroundColor: "#121b2d", borderColor: "#2b3854" }}
    >
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold border border-slate-600 text-slate-300">
        DOC
      </span>
      <span>{file.name}</span>
      <svg className="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  );
}

function SectionCard({ item, type }) {
  const [open, setOpen] = useState(false);

  const statusColor = type === "completed" ? "#7f95bb" : "#4f6388";

  return (
    <div
      className={`section-card rounded-2xl border overflow-hidden ${
        open ? "ring-2 ring-slate-600 ring-opacity-70" : ""
      }`}
      style={{ backgroundColor: "#0f172a", borderColor: "#24314a" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-6 flex items-start gap-4"
      >
        <div className="flex-shrink-0 mt-0.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full mt-1.5" style={{ backgroundColor: statusColor }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap mb-1">
            <span className="text-xs font-bold text-slate-400 tracking-widest">{item.id}</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full border text-slate-300" style={{ borderColor: "#2f3c59", backgroundColor: "#121b2d" }}>
              {item.tag}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-slate-100 font-display">{item.title}</h3>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">{item.summary}</p>

          {type === "progress" && (
            <div className="mt-3">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Progress</span>
                <span>{item.progress}%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "#202b41" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #4f6388 0%, #8fa4c7 100%)",
                    width: `${item.progress}%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>
        <div className="flex-shrink-0 ml-4">
          <svg
            className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      <div className={`accordion-content ${open ? "open" : ""}`}>
        <div className="px-6 pb-6 pt-0 border-t" style={{ borderColor: "#1f2a40" }}>
          <ul className="mt-4 space-y-2">
            {item.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="mt-0.5 flex-shrink-0" style={{ color: "#8ea4c7" }}>▸</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {item.files && item.files.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Attached Files</p>
              <div className="flex flex-wrap gap-2">
                {item.files.map((f, i) => (
                  <FileChip key={i} file={f} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FutureCard({ item, index }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`rounded-2xl p-6 border transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{
        background: "linear-gradient(165deg, rgba(20,27,44,0.96), rgba(14,19,31,0.94))",
        borderColor: "#25304a",
        transitionDelay: `${index * 120}ms`,
      }}
    >
      <div className="text-[11px] uppercase tracking-[0.17em] text-slate-400 mb-4">Strategic Track</div>
      <h3 className="font-semibold text-slate-100 mb-3 font-display text-xl">{item.title}</h3>
      <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <>
      <Head>
        <title>AI & Technology Report — Limitless Insurance</title>
        <meta name="description" content="AI and Technology Integration Executive Report — Limitless Insurance, March 2026" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div style={{ background: "radial-gradient(circle at top left, #1e2a45 0%, #0d1220 44%, #090d16 100%)" }}>
        <header className="border-b" style={{ borderColor: "#1b263d" }}>
          <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
            style={{ backgroundColor: "rgba(79,99,136,0.2)", color: "#aec0da" }}
          >
            Limitless Insurance · March 2026
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold text-slate-100 leading-tight mb-5 font-display">
            AI & Technology<br />
            <span style={{ color: "#95abd0" }}>Executive Briefing</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            A complete overview of every AI and technology initiative launched, currently in development,
            and planned for the future at Limitless Insurance.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={REPORT_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
              style={{ backgroundColor: "#4f6388", color: "#ecf2fb" }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Full Report (PDF)
            </a>
            <a
              href={ALL_FILES_FOLDER}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-slate-200 border transition-all"
              style={{ borderColor: "#3a4a6b" }}
            >
              Open All Files
            </a>
            <a
              href="#initiatives"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-slate-200 border transition-all"
              style={{ borderColor: "#33415f" }}
            >
              Browse Initiatives ↓
            </a>
          </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-12 space-y-16">

          <section>
            <div className="mb-8">
              <h2 className="text-3xl font-semibold text-slate-100 gold-underline font-display">Key Metrics</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {KPI_METRICS.map((kpi, i) => (
                <KPICard key={i} {...kpi} index={i} />
              ))}
            </div>
          </section>

          <section className="rounded-2xl p-8 border" style={{ borderColor: "#263553", background: "linear-gradient(145deg, #141d30 0%, #101728 100%)" }}>
            <h2 className="text-2xl font-semibold text-slate-100 mb-4 font-display">Executive Summary</h2>
            <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
              <p>
                Since early March 2026, a comprehensive AI and technology integration initiative has been launched
                at Limitless Insurance to modernize operations, eliminate manual inefficiencies, and unlock new
                revenue streams across all departments.
              </p>
              <p>
                The initiative addresses core operational challenges: fragmented client databases spread across
                23+ agent spreadsheets, no unified CRM, no automated lead nurturing, zero cross-sell infrastructure
                between departments, and manual processes causing missed follow-ups across a team of 16 appointment
                setters making 700–820 dials per day.
              </p>
              <p>
                To date, the work has produced AI-generated cross-selling lead lists from 12,696 deduplicated
                client records, a complete GoHighLevel CRM architecture, a performance tracking application,
                automated HealthSherpa enrollment lookups, and a strategic action plan guiding the company
                through its next 12 months of growth.
              </p>
            </div>
          </section>

          <section id="initiatives">
            <div className="flex items-center gap-2 mb-8 flex-wrap">
              <h2 className="text-3xl font-semibold text-slate-100 mr-4 font-display">Initiatives</h2>
              {["all", "completed", "in-progress"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all capitalize border ${
                    activeTab === tab ? "text-slate-100" : "text-slate-300"
                  }`}
                  style={{
                    borderColor: activeTab === tab ? "#6077a1" : "#2f3d5c",
                    backgroundColor: activeTab === tab ? "#2a3a58" : "#101828",
                  }}
                >
                  {tab === "all" ? "All" : tab === "completed" ? "Completed" : "In Progress"}
                </button>
              ))}
            </div>

            {(activeTab === "all" || activeTab === "completed") && (
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px flex-1" style={{ backgroundColor: "#2c3b5b" }} />
                  <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Completed</span>
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full border text-slate-300" style={{ borderColor: "#2f3d5c", backgroundColor: "#101828" }}>
                    {COMPLETED.length}
                  </span>
                  <div className="h-px flex-1" style={{ backgroundColor: "#2c3b5b" }} />
                </div>
                <div className="space-y-3">
                  {COMPLETED.map((item) => (
                    <SectionCard key={item.id} item={item} type="completed" />
                  ))}
                </div>
              </div>
            )}

            {(activeTab === "all" || activeTab === "in-progress") && (
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px flex-1" style={{ backgroundColor: "#2c3b5b" }} />
                  <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">In Progress</span>
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full border text-slate-300" style={{ borderColor: "#2f3d5c", backgroundColor: "#101828" }}>
                    {IN_PROGRESS.length}
                  </span>
                  <div className="h-px flex-1" style={{ backgroundColor: "#2c3b5b" }} />
                </div>
                <div className="space-y-3">
                  {IN_PROGRESS.map((item) => (
                    <SectionCard key={item.id} item={item} type="progress" />
                  ))}
                </div>
              </div>
            )}
          </section>

          <section>
            <div className="mb-8">
              <h2 className="text-3xl font-semibold text-slate-100 gold-underline font-display">Future Roadmap</h2>
              <p className="text-sm text-slate-400 mt-4">The next phase of AI and technology integration at Limitless Insurance.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FUTURE.map((item, i) => (
                <FutureCard key={i} item={item} index={i} />
              ))}
            </div>
          </section>

          <section className="rounded-2xl border p-8" style={{ borderColor: "#2d3a57", background: "linear-gradient(145deg, #111827, #0f172a)" }}>
            <h2 className="text-2xl font-semibold mb-6 text-slate-100 font-display">Impact Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div>
                <div className="font-semibold text-slate-100 mb-2 font-display text-xl">Efficiency</div>
                <p className="text-slate-300 leading-relaxed">
                  Automated authorization lookups have reduced per-consumer processing time by over 70%, freeing staff from hours of daily manual data entry.
                </p>
              </div>
              <div>
                <div className="font-semibold text-slate-100 mb-2 font-display text-xl">Revenue</div>
                <p className="text-slate-300 leading-relaxed">
                  AI-generated cross-sell lead lists from 12,696 deduplicated records create direct revenue pathways across Final Expense, IUL, Mortgage Protection, and P&C.
                </p>
              </div>
              <div>
                <div className="font-semibold text-slate-100 mb-2 font-display text-xl">Infrastructure</div>
                <p className="text-slate-300 leading-relaxed">
                  A fully designed CRM architecture, performance tracking system, and SMS automation framework positions Limitless to scale to 30+ agents and two offices.
                </p>
              </div>
            </div>
          </section>
        </main>

        <footer className="mt-16 py-10 border-t text-center" style={{ borderColor: "#1d2940" }}>
          <p className="text-xs text-slate-400">
            Prepared by <strong className="text-slate-200">Pablo Cano Burcher</strong> · Limitless Insurance · March 2026
          </p>
          <p className="text-xs text-slate-500 mt-1">AI & Technology Integration Report — Confidential</p>
        </footer>
      </div>
    </>
  );
}
