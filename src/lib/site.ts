export const site = {
  name: "KARM Finance",
  tagline: "Financing made simple",
  description:
    "Fast approvals and transparent vehicle loans for new cars, used cars, and two-wheelers across India.",
  phone: "+919996730066",
  phoneDisplay: "+91 99967 30066",
  altPhone: "+91 98765 43210",
  email: "support@karmfinance.in",
  whatsapp: "919996730066",
} as const;

export const nav = [
  { href: "/loans", label: "Loans" },
  { href: "/emi", label: "EMI calculator" },
  { href: "/partners", label: "Partners" },
  { href: "/about", label: "About" },
  { href: "/roadmap", label: "30-day plan" },
] as const;

export const loanProducts = [
  {
    slug: "new-car",
    title: "New car loans",
    summary: "Quick digital approvals for brand-new vehicles with clear EMI and tenure options.",
    highlights: ["Same-day eligibility check", "Dealer desk support", "Flexible tenure up to 7 years"],
    rateFrom: "9.75%",
    tenure: "12–84 months",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "used-car",
    title: "Used car loans",
    summary: "Competitive rates on pre-owned cars with transparent valuation and paperwork help.",
    highlights: ["Fair valuation guidance", "Refinance options", "Minimal documentation"],
    rateFrom: "11.25%",
    tenure: "12–60 months",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "two-wheeler",
    title: "Two-wheeler loans",
    summary: "Easy bike and scooter financing with fast turnaround and low starting EMIs.",
    highlights: ["Approvals in hours", "Low down payment", "City-wide dealer network"],
    rateFrom: "10.50%",
    tenure: "12–48 months",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "commercial",
    title: "Commercial vehicles",
    summary: "Working capital friendly loans for business fleets and commercial use vehicles.",
    highlights: ["Business KYC support", "Fleet-ready offers", "Dedicated relationship manager"],
    rateFrom: "12.00%",
    tenure: "12–60 months",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=80",
  },
] as const;

export const partners = [
  {
    title: "Lender network",
    body: "Banks and NBFCs offering competitive rates matched to your profile.",
  },
  {
    title: "Dealer partners",
    body: "Seamless integration with showrooms and vehicle marketplaces.",
  },
  {
    title: "Tech platform",
    body: "Digital approvals, status tracking, and transparent offer comparison.",
  },
  {
    title: "Customer care",
    body: "Human support that guides every step from quote to disbursal.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Getting my two-wheeler loan approved was so quick and transparent. KARM Finance made the whole process stress-free.",
    name: "Ravi Kumar",
    place: "Delhi",
  },
  {
    quote:
      "Competitive rates and seamless dealership integration. Buying my car felt effortless.",
    name: "Anita Joshi",
    place: "Mumbai",
  },
  {
    quote:
      "Clear EMIs, no surprise charges, and someone always available on WhatsApp when I had questions.",
    name: "Imran Shaikh",
    place: "Pune",
  },
] as const;

export const roadmap = [
  {
    week: "Week 1",
    days: "Days 1–7",
    title: "Foundation & partner rails",
    items: [
      "Lock lender and dealer partner shortlist",
      "Finalize digital approval workflow",
      "Publish loan product pages with clear eligibility",
      "Stand up lead capture + WhatsApp handoff",
    ],
  },
  {
    week: "Week 2",
    days: "Days 8–14",
    title: "Customer journey live",
    items: [
      "Ship EMI calculator and quote form",
      "Launch new / used / two-wheeler funnels",
      "Train dealer desk on lead routing",
      "Instrument conversion tracking",
    ],
  },
  {
    week: "Week 3",
    days: "Days 15–21",
    title: "Ops & support depth",
    items: [
      "Onboard dealer integrations",
      "Define SLA for callbacks and document review",
      "Build customer status messaging templates",
      "Pilot first city cluster campaigns",
    ],
  },
  {
    week: "Week 4",
    days: "Days 22–30",
    title: "Scale & refine",
    items: [
      "Run lead-gen campaigns across priority cities",
      "Measure approval conversion by product",
      "Tune lender routing rules",
      "Ship polish pass from real applicant feedback",
    ],
  },
] as const;

export const steps = [
  {
    n: "01",
    title: "Share basics",
    body: "Tell us the vehicle type, city, and a rough budget — under two minutes.",
  },
  {
    n: "02",
    title: "See offers",
    body: "We match you with lender options and a clear EMI range.",
  },
  {
    n: "03",
    title: "Get approved",
    body: "Complete light documentation and move to disbursal with dealer support.",
  },
] as const;
