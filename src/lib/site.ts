export const site = {
  name: "KARM Finance",
  tagline: "Credit intelligence. Financing readiness.",
  description:
    "KARM Finance builds the financing mechanism — KARM SCORE, customer profiling, loan workflow, lender matching and operations — ready for live acquisition.",
  phone: "+919996730066",
  phoneDisplay: "+91 99967 30066",
  email: "support@karmfinance.in",
  whatsapp: "919996730066",
  owner: "@MAANAV",
  roadmapDate: "20 Nov 2026",
} as const;

export const nav = [
  { href: "/karm-score", label: "KARM SCORE" },
  { href: "/cibil", label: "CIBIL checker" },
  { href: "/apply", label: "Apply" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/roadmap", label: "30-day plan" },
] as const;

export const phases = [
  {
    id: "phase-0",
    days: "Days 0–12",
    title: "KARM SCORE & data intelligence",
    priority: "Build the foundational credit-intelligence mechanism first.",
    outcome:
      "A working KARM SCORE that gathers, organises and analyses customer data into a financing-readiness profile.",
    items: [
      "Develop KARM SCORE calculation framework",
      "Customer data collection: financial, banking, income, business",
      "Customer profiling and financial assessment",
      "Document verification and data validation",
      "Credit profile and financial risk indicators",
      "Categorise by financing readiness",
      "Customer financial profile dashboard",
      "Data consent, security and access controls",
    ],
  },
  {
    id: "phase-1",
    days: "Days 13–18",
    title: "Financing mechanism & workflow",
    priority: "Customer enters the ecosystem and gets assessed.",
    outcome:
      "A customer can submit information, complete documentation and have their profile assessed for suitable financing.",
    items: [
      "Finalise financing product categories",
      "Loan application workflow and forms",
      "Eligibility rules and document checklists",
      "Secure document upload",
      "CRM pipeline and status tracking",
      "Customer financial profile",
      "Internal application processing",
      "Lender and product matching logic",
    ],
  },
  {
    id: "phase-2",
    days: "Days 19–24",
    title: "Partner integration & operations",
    priority: "Multi-institution processing without single-lender dependency.",
    outcome:
      "Cases flow through multiple banks and NBFCs with routing, follow-up and disbursement tracking.",
    items: [
      "DSA onboarding and submission workflow",
      "Multi-bank and NBFC partner framework",
      "Map products against eligibility",
      "Partner documentation requirements",
      "Lender-wise application routing",
      "Case follow-up and escalation",
      "Sanction and disbursement tracking",
      "Commission and payout tracking",
    ],
  },
  {
    id: "phase-3",
    days: "Days 25–30",
    title: "Testing, automation & go-live",
    priority: "Prove the mechanism, then soft launch.",
    outcome:
      "A working KARM Finance mechanism ready for live acquisition, processing and partner coordination.",
    items: [
      "Test complete customer journey",
      "Test KARM SCORE on multiple profiles",
      "Test documents, matching and CRM",
      "Test notifications and tracking",
      "Resolve critical bugs",
      "Soft launch and live processing",
    ],
  },
] as const;

export const modules = [
  {
    name: "KARM SCORE",
    deliverable: "Credit intelligence and financial readiness mechanism",
    href: "/karm-score",
  },
  {
    name: "CIBIL Checker",
    deliverable: "Bureau-style score check to inform readiness",
    href: "/cibil",
  },
  {
    name: "Data Engine",
    deliverable: "Customer data collection and structured profiles",
    href: "/apply",
  },
  {
    name: "Application System",
    deliverable: "Digital loan application workflow",
    href: "/apply",
  },
  {
    name: "Dashboard",
    deliverable: "Application, sanction and disbursement tracking",
    href: "/dashboard",
  },
  {
    name: "Financing Matrix",
    deliverable: "Product, eligibility and lender mapping",
    href: "/partners",
  },
] as const;

export const financingCategories = [
  {
    title: "Personal financing",
    body: "Salaried and professional profiles with income verification and repayment capacity checks.",
  },
  {
    title: "Business financing",
    body: "Working capital and growth facilities assessed on business cash flow and banking behaviour.",
  },
  {
    title: "Asset-backed financing",
    body: "Secured facilities matched to eligibility, documentation and partner product rules.",
  },
  {
    title: "Refinance & top-up",
    body: "Existing facility review with risk indicators and partner-wise routing.",
  },
] as const;
