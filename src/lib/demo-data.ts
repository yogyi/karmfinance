import type { KarmInputs } from "@/lib/scoring";

/** Ready-to-use sample profiles for soft-launch demos. */

export const demoApplicants = {
  strong: {
    label: "Strong — manufacturing CFO",
    fullName: "Neha Kapoor",
    pan: "ABCPK1234L",
    mobile: "9876543210",
    city: "Pune",
    product: "loan-against-securities",
    amount: "24000000",
    employment: "business",
    income: "450000",
    notes:
      "Demo: promoter liquidity against listed holdings for working-capital bridge. Anchor buyers on 60-day terms.",
  },
  average: {
    label: "Fair — MSME promoter",
    fullName: "Arjun Desai",
    pan: "BXZPD5678M",
    mobile: "9123456789",
    city: "Ahmedabad",
    product: "receivables-factoring",
    amount: "8500000",
    employment: "business",
    income: "180000",
    notes:
      "Demo: invoice discounting against OEM anchors. GST and banking pack ready.",
  },
  building: {
    label: "Building — early growth",
    fullName: "Meera Nair",
    pan: "CGHMN9012P",
    mobile: "9988776655",
    city: "Bengaluru",
    product: "structured-credit",
    amount: "35000000",
    employment: "self-employed",
    income: "95000",
    notes:
      "Demo: growth bridge for SaaS services. Docs partially ready; score may show Building band.",
  },
} as const;

export type DemoApplicantKey = keyof typeof demoApplicants;

export const demoKarmProfiles: Record<
  DemoApplicantKey,
  { label: string; inputs: KarmInputs }
> = {
  strong: {
    label: "Strong readiness",
    inputs: {
      monthlyIncome: 450000,
      employment: "business",
      yearsInJob: 8,
      bankVintageYears: 10,
      existingEmis: 45000,
      missedPayments12m: 0,
      hasBusinessDocs: true,
      hasBankStatements: true,
      hasIdProof: true,
    },
  },
  average: {
    label: "Fair readiness",
    inputs: {
      monthlyIncome: 180000,
      employment: "business",
      yearsInJob: 4,
      bankVintageYears: 5,
      existingEmis: 42000,
      missedPayments12m: 1,
      hasBusinessDocs: true,
      hasBankStatements: true,
      hasIdProof: true,
    },
  },
  building: {
    label: "Building readiness",
    inputs: {
      monthlyIncome: 95000,
      employment: "self-employed",
      yearsInJob: 1,
      bankVintageYears: 2,
      existingEmis: 38000,
      missedPayments12m: 2,
      hasBusinessDocs: false,
      hasBankStatements: true,
      hasIdProof: true,
    },
  },
};

export const demoEmi = {
  principal: 2500000,
  annualRate: 11.5,
  tenureMonths: 60,
} as const;
