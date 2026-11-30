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
  { href: "/products", label: "Products" },
  { href: "/karm-score", label: "KARM SCORE" },
  { href: "/cibil", label: "CIBIL" },
  { href: "/apply", label: "Apply" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/roadmap", label: "30-day plan" },
] as const;

export const stats = [
  {
    value: "2–7 days",
    label: "Target turnaround",
    detail: "From complete file to indicative sanction path",
  },
  {
    value: "₹25L–₹50Cr",
    label: "Facility range",
    detail: "Sample ticket band across secured products",
  },
  {
    value: "100%",
    label: "Secured focus",
    detail: "Asset / cash-flow backed structures preferred",
  },
  {
    value: "4+",
    label: "Product lines",
    detail: "LAS, receivables, mortgage-backed, structured",
  },
] as const;

export const products = [
  {
    slug: "loan-against-securities",
    code: "01",
    title: "Loan against securities",
    short: "Liquidity against listed shares and approved debt instruments.",
    summary:
      "Promoter and HNI liquidity without forced sale — pledge-based facilities with clear LTV bands and fast documentation.",
    highlights: [
      { label: "Ticket size", value: "₹25 Lakh – ₹20 Crore" },
      { label: "LTV", value: "Equity up to 50% · Debt up to 85%" },
      { label: "Turnaround", value: "2–5 working days" },
      { label: "Security", value: "NSDL / CDSL pledge" },
    ],
    features: [
      "Review shareholding, fundamentals and capital need within 24 hours",
      "Parallel legal + depository pledge workflow",
      "Flexible interest servicing with bullet / amortising options",
      "KARM SCORE + CIBIL used for readiness banding before lender match",
    ],
    docs: ["PAN / KYC", "Demat holdings statement", "Bank statements 6 months", "Board resolution if applicable"],
  },
  {
    slug: "receivables-factoring",
    code: "02",
    title: "Receivables discounting / factoring",
    short: "Unlock invoice cash early against verified anchor receivables.",
    summary:
      "Working-capital bridge for MSMEs and mid-corporates — discount accepted invoices and get funds without waiting full credit cycles.",
    highlights: [
      { label: "Advance", value: "Up to 90% of accepted invoice" },
      { label: "Facility", value: "₹25 Lakh – ₹15 Crore" },
      { label: "Tenor", value: "60–180 days" },
      { label: "Disbursal", value: "As early as Day 3*" },
    ],
    features: [
      "Invoice verification with anchor / buyer",
      "Escrow or controlled collection path",
      "Recurring limit for approved supplier ecosystems",
      "Status tracked on KARM operations dashboard",
    ],
    docs: ["GST returns", "Invoice pack", "Buyer PO / contract", "Banking & KYC"],
  },
  {
    slug: "mortgage-backed",
    code: "03",
    title: "Mortgage-backed loans",
    short: "Credit against clear-title real estate and lease rentals.",
    summary:
      "Project and enterprise liquidity backed by prime collateral — structures that respect cash-flow timing, not only EMI rigidity.",
    highlights: [
      { label: "Ticket size", value: "₹50 Lakh – ₹40 Crore" },
      { label: "Security cover", value: "Typically 1.5x–2.0x+" },
      { label: "Turnaround", value: "5–12 working days" },
      { label: "Structures", value: "LRD · Term · Hybrid" },
    ],
    features: [
      "Independent legal + technical diligence",
      "Lease rental discounting for cash-flow aligned repayment",
      "Escrow monitoring where required",
      "Partner routing across banks / NBFCs via financing matrix",
    ],
    docs: ["Title pack", "Valuation", "Lease deeds if LRD", "Financials & KYC"],
  },
  {
    slug: "structured-credit",
    code: "04",
    title: "Structured credit",
    short: "Bespoke capital when standard term loans do not fit.",
    summary:
      "Mezzanine-style, event-driven and growth bridges — tailored amortisation once underwriting finds a strong borrower.",
    highlights: [
      { label: "Ticket size", value: "₹1 Crore – ₹50 Crore" },
      { label: "Security", value: "100% asset / cash-flow backed" },
      { label: "Turnaround", value: "7–14 days" },
      { label: "Use cases", value: "Growth · Buyouts · Recap" },
    ],
    features: [
      "Custom covenants aligned to business cycle",
      "Hybrid security packages",
      "Committee-style term sheet after KARM SCORE review",
      "Sanction and disbursement tracked end-to-end",
    ],
    docs: ["Business plan", "Financial model", "Security schedule", "Promoter KYC"],
  },
] as const;

export const journey = [
  {
    day: "Day 0",
    title: "Inquiry & score",
    body: "Share basics, run CIBIL + KARM SCORE, pick a product track.",
  },
  {
    day: "Day 1",
    title: "Underwrite signals",
    body: "Income, banking, collateral and risk indicators organised into a readiness profile.",
  },
  {
    day: "Day 2–3",
    title: "Docs & matching",
    body: "Checklist complete → lender / product matrix match → indicative terms.",
  },
  {
    day: "Day 3–7",
    title: "Sanction path",
    body: "Partner routing, follow-up, sanction and disbursement tracking on the dashboard.",
  },
] as const;

export const principles = [
  {
    title: "Mechanism first",
    body: "Build score, workflow and routing before scaling headcount.",
  },
  {
    title: "Rigor",
    body: "Go deeper on data and documents before going faster on disbursal.",
  },
  {
    title: "Stewardship",
    body: "Consent, security and clear borrower communication by default.",
  },
  {
    title: "Discipline",
    body: "Conservative on risk, flexible on structure once readiness is strong.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "KARM SCORE made our file readable in one screen — lenders asked fewer back-and-forth questions.",
    name: "Neha Kapoor",
    role: "CFO, mid-market manufacturing",
    metric: "Sanction in 6 days",
  },
  {
    quote:
      "Receivables facility against our anchor invoices unlocked payroll week without stretching supplier credit.",
    name: "Arjun Desai",
    role: "Promoter, auto-components MSME",
    metric: "₹1.8 Cr limit",
  },
  {
    quote:
      "Dashboard status meant our CA and I always knew if we were in docs, match or sanction — no black box.",
    name: "Meera Nair",
    role: "Founder, SaaS services",
    metric: "KARM SCORE 81",
  },
] as const;

export const sectors = [
  "Manufacturing",
  "Trading & distribution",
  "Professional services",
  "Renewables & infra vendors",
  "Healthcare clinics",
  "Tech / SaaS MSMEs",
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
    name: "Products",
    deliverable: "LAS, factoring, mortgage-backed and structured credit",
    href: "/products",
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

export const financingCategories = products.map((p) => ({
  title: p.title,
  body: p.short,
  href: `/products#${p.slug}`,
}));
