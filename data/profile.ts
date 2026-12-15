// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to change the site's content.
// Every number here should be one you can defend in an interview.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Khoa (David) Tran",
  title: "Data Analyst",
  tagline: "SQL · Python · Power BI · Excel",
  location: "Toronto, ON",
  status: "Graduating Dec 2026 · Open to new-grad Data Analyst / BI roles",
  intro:
    "Final-year Computer Systems Technology student at Sheridan College. I build data pipelines, dashboards, and forecasts end to end, and I care most about whether the numbers actually reconcile.",
  links: {
    linkedin: "https://www.linkedin.com/in/khoatran-da",
    github: "https://github.com/David277353",
    // Put your resume at public/resume.pdf (exact name) and this link works.
    resume: "/resume.pdf",
  },
};

export type Project = {
  title: string;
  period?: string;
  role?: string; // "Solo", "Team of 5", etc.
  question: string; // the business question, one sentence
  tools: string[];
  results: string[]; // 1–3 verified outcomes
  image?: string; // e.g. "/images/vietdist.png" (file goes in public/images/)
  repo?: string;
  inProgress?: boolean;
};

export const projects: Project[] = [
  {
    title: "VietDist Analytics Platform",
    period: "Jun–Jul 2026",
    role: "Solo (mentor gave direction only)",
    question:
      "Can a distributor's 10 messy sources (CSV, XLSX, XLSM, XLSB) become one trustworthy sales model?",
    tools: ["Python", "PostgreSQL", "Medallion (Bronze/Silver/Gold)", "SCD Type 2", "Power BI"],
    results: [
      "Reconciled 119,101 sales lines end to end: raw = staging = fact_sales",
      "Caught a dedup-on-order_id rule that would have silently deleted ~69,000 valid lines",
      "0 orphan surrogate keys and 0 duplicates on (order_id, product_id)",
    ],
    image: undefined, // TODO: add a Power BI screenshot, e.g. "/images/vietdist.png"
    repo: undefined, // TODO: add repo URL
  },
  {
    title: "Sales Forecasting & Inventory Planning",
    period: "Jul–Aug 2026",
    role: "Solo",
    question: "How much of each SKU will sell next period, per channel, and why?",
    tools: ["Python", "LightGBM", "SHAP", "Time-based validation"],
    results: [
      "Forecast 676 SKUs across 6 channels; WAPE 0.531, 17% better than the lag_14 baseline (0.637)",
      "Found an undocumented 2-day reporting cycle that was distorting baseline comparisons",
    ],
    repo: "https://github.com/David277353/Sales-Forecasting-Inventory-Planning",
  },
  {
    title: "Resilience Rewired: Financial Resilience Engine",
    period: "Nov 2026",
    role: "Sheridan Datathon 2026 (Tangerine track) · my own build; team of 3",
    question:
      "How long could a bank customer last if their income dropped tomorrow, and what should they do about it?",
    tools: ["Python", "pandas", "SciPy", "Streamlit", "Altair", "Hypothesis testing"],
    results: [
      "Found that pre-loan minimum balance separates defaults from repaid loans (AUC 0.83 in-sample, 682 loans)",
      "Showed 26.2% of 4,500 accounts already overspend monthly; 35% would run out of savings within 6 months of a job loss",
      "Verified the engine with 9 tests, including an independent reference implementation built from the raw files",
    ],
    image: undefined, // TODO: copy docs/screenshots/01_know_the_customer.png from the repo to public/images/resilience.png, then set "/images/resilience.png"
    repo: "https://github.com/David277353/financial-resilience-engine",
  },
  {
    title: "E-Commerce Data Analytics",
    period: "Jan–Feb 2026",
    role: "Solo",
    question: "What drives revenue and which products are bought together?",
    tools: ["SQL", "BigQuery", "UNNEST", "Window functions", "CTEs"],
    results: [
      "Tracked $240K+ cumulative revenue over 14 weeks from nested Google Analytics data",
      "Identified Google Sunglasses as the top co-purchase (20 units, ~3x the next item)",
    ],
    repo: "https://github.com/David277353/Data-Analyst-Project-1-SQL-",
  },
  {
    title: "Fashion Market & Sales Analysis",
    period: "Mar–Apr 2026",
    role: "Solo",
    question: "Which marketing campaigns actually return their ad spend?",
    tools: ["Power BI", "DAX", "Star schema"],
    results: [
      // TODO: add ONE verified headline number here. Your files have two different
      // sets of figures for this project; pick the version you can defend.
      "Built a star-schema model and multi-page Power BI report ranking campaigns by ROI",
    ],
  },
  {
    title: "Bank Customer Churn Analysis",
    role: "Solo",
    question: "Who is leaving the bank, and what should the manager do about it?",
    tools: ["Power BI", "DAX", "Star schema", "Stakeholder presentation"],
    results: [
      "Analyzed 10,000 customers across 3 countries; overall churn rate 20.37%",
      "Presented findings in a 7-slide deck for a manager audience",
    ],
  },
  {
    title: "U+ Youth Volunteerism Benchmark",
    period: "Apr–May 2026",
    role: "For U+ Education (nonprofit)",
    question: "How has youth volunteering in Canada changed between 2018 and 2023?",
    tools: ["Excel", "Statistics Canada data", "Data dictionary"],
    results: [
      "Built an 8-age-group benchmark with 13 QA checks and a data dictionary",
      "Wrote a 1-page insight memo with 5 recommendations for program leads",
    ],
  },
];

export const experience = [
  {
    role: "Data Analyst (Volunteer), Volunteer Connect",
    org: "U+ Education",
    period: "Mar 2026 – present",
    points: [
      "Team project DA-42: Tableau labour-market and partner-prospect dashboards joining CRA charity and Canada Summer Jobs data",
      "Team cleaned ~49,745 Job Bank records down to 2,577 relevant postings across 5 career pathways",
    ],
  },
];

export const skills = {
  "Querying & data": ["SQL", "BigQuery", "PostgreSQL", "Python (pandas)"],
  "BI & reporting": ["Power BI", "DAX", "Excel", "Tableau (basic)"],
  "Modelling": ["Star schema", "SCD Type 2", "Medallion architecture"],
  "ML": ["LightGBM", "SHAP", "Time-series validation"],
};
