/** Deterministic demo scoring — replace with bureau/API integrations later. */

export type KarmInputs = {
  monthlyIncome: number;
  employment: "salaried" | "self-employed" | "business" | "other";
  yearsInJob: number;
  bankVintageYears: number;
  existingEmis: number;
  missedPayments12m: number;
  hasBusinessDocs: boolean;
  hasBankStatements: boolean;
  hasIdProof: boolean;
};

export type KarmResult = {
  score: number;
  band: "Excellent" | "Strong" | "Fair" | "Building" | "Needs work";
  readiness: string;
  factors: { label: string; points: number; max: number; note: string }[];
};

export function computeKarmScore(input: KarmInputs): KarmResult {
  const incomePts = Math.min(25, Math.floor(input.monthlyIncome / 20000) * 5);
  const empPts =
    input.employment === "salaried"
      ? 15
      : input.employment === "business"
        ? 14
        : input.employment === "self-employed"
          ? 12
          : 8;
  const tenurePts = Math.min(15, input.yearsInJob * 3 + input.bankVintageYears * 2);
  const burden =
    input.monthlyIncome > 0
      ? Math.min(1, input.existingEmis / input.monthlyIncome)
      : 1;
  const burdenPts = Math.round((1 - burden) * 20);
  const historyPts = Math.max(0, 15 - input.missedPayments12m * 5);
  const docsPts =
    (input.hasIdProof ? 4 : 0) +
    (input.hasBankStatements ? 4 : 0) +
    (input.hasBusinessDocs ? 2 : 0);

  const factors = [
    {
      label: "Income capacity",
      points: incomePts,
      max: 25,
      note: "Higher stable income improves financing readiness.",
    },
    {
      label: "Employment / business",
      points: empPts,
      max: 15,
      note: "Profile type used for product matching.",
    },
    {
      label: "Stability (job + banking)",
      points: Math.min(15, tenurePts),
      max: 15,
      note: "Longer tenure and bank vintage reduce risk.",
    },
    {
      label: "EMI burden",
      points: burdenPts,
      max: 20,
      note: "Lower existing EMI-to-income leaves room for new facilities.",
    },
    {
      label: "Repayment history",
      points: historyPts,
      max: 15,
      note: "Recent misses pull the readiness band down.",
    },
    {
      label: "Documentation readiness",
      points: docsPts,
      max: 10,
      note: "Complete docs speed verification and lender routing.",
    },
  ];

  const score = Math.max(
    0,
    Math.min(
      100,
      factors.reduce((sum, f) => sum + f.points, 0),
    ),
  );

  const band =
    score >= 85
      ? "Excellent"
      : score >= 70
        ? "Strong"
        : score >= 55
          ? "Fair"
          : score >= 40
            ? "Building"
            : "Needs work";

  const readiness =
    score >= 70
      ? "Ready for multi-lender matching with standard documentation."
      : score >= 55
        ? "Eligible for selective products — strengthen docs and reduce EMI burden."
        : "Focus on profile repair before full financing applications.";

  return { score, band, readiness, factors };
}

export type CibilInputs = {
  pan: string;
  mobile: string;
  fullName: string;
};

export type CibilResult = {
  score: number;
  band: string;
  factors: { label: string; status: "good" | "ok" | "watch"; detail: string }[];
  reference: string;
};

function hashSeed(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function computeDemoCibil(input: CibilInputs): CibilResult {
  const pan = input.pan.trim().toUpperCase();
  const mobile = input.mobile.replace(/\D/g, "").slice(-10);
  const seed = hashSeed(`${pan}:${mobile}:${input.fullName.trim().toLowerCase()}`);
  // Demo range 580–850, deterministic per identity
  const score = 580 + (seed % 271);
  const band =
    score >= 750
      ? "Excellent"
      : score >= 700
        ? "Good"
        : score >= 650
          ? "Fair"
          : score >= 600
            ? "Average"
            : "Needs improvement";

  const factors: CibilResult["factors"] = [
    {
      label: "Payment history",
      status: score >= 700 ? "good" : score >= 640 ? "ok" : "watch",
      detail:
        score >= 700
          ? "On-time payments dominate the simulated history."
          : "Simulated late marks are pulling the score.",
    },
    {
      label: "Credit utilisation",
      status: score >= 720 ? "good" : score >= 650 ? "ok" : "watch",
      detail:
        score >= 720
          ? "Utilisation looks comfortable in this demo profile."
          : "Higher card/loan utilisation is weighing on the demo score.",
    },
    {
      label: "Credit age & mix",
      status: score >= 680 ? "good" : "ok",
      detail: "Age and mix are synthesised for illustration only.",
    },
    {
      label: "Recent enquiries",
      status: score >= 700 ? "good" : score >= 630 ? "ok" : "watch",
      detail:
        score >= 700
          ? "Enquiry activity looks moderate."
          : "Recent enquiry volume is elevated in this simulation.",
    },
  ];

  return {
    score,
    band,
    factors,
    reference: `KF-CIBIL-${seed.toString(36).toUpperCase().slice(0, 8)}`,
  };
}

export function isValidPan(pan: string) {
  return /^[A-Z]{5}[0-9]{4}[A-Z]$/i.test(pan.trim());
}
