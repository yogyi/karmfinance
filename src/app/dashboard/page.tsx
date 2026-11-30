import type { Metadata } from "next";
import { LinkButton } from "@/components/link-button";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Sample KARM Finance dashboard for application, sanction and disbursement tracking.",
};

const pipeline = [
  { stage: "Lead captured", count: 42, tone: "bg-mist text-forest" },
  { stage: "KARM SCORE done", count: 31, tone: "bg-mist text-forest" },
  { stage: "Docs in review", count: 16, tone: "bg-amber-50 text-amber-900" },
  { stage: "Lender matched", count: 12, tone: "bg-sky-50 text-sky-900" },
  { stage: "Sanctioned", count: 7, tone: "bg-emerald-50 text-emerald-900" },
  { stage: "Disbursed", count: 4, tone: "bg-signal/40 text-signal-foreground" },
];

const cases = [
  {
    id: "KF-8F2A1C",
    name: "Ananya Mehta",
    product: "Loan against securities",
    score: 78,
    status: "Lender matched",
    amount: "₹2.4 Cr",
    partner: "NBFC-A",
  },
  {
    id: "KF-3C91D0",
    name: "Vikram Shah",
    product: "Receivables / factoring",
    score: 71,
    status: "Docs in review",
    amount: "₹85 L",
    partner: "Pending",
  },
  {
    id: "KF-AA12E4",
    name: "Sana Qureshi",
    product: "Mortgage-backed",
    score: 84,
    status: "Sanctioned",
    amount: "₹6.0 Cr",
    partner: "Bank-B",
  },
  {
    id: "KF-77B0F9",
    name: "Rahul Iyer",
    product: "Structured credit",
    score: 66,
    status: "KARM SCORE done",
    amount: "₹3.5 Cr",
    partner: "—",
  },
  {
    id: "KF-11D4E2",
    name: "Kabir Sethi",
    product: "Structured credit",
    score: 80,
    status: "Disbursed",
    amount: "₹5.0 Cr",
    partner: "NBFC-C",
  },
];

const revenue = [
  { label: "Month pipeline", value: "₹48.2 Cr" },
  { label: "Sanctioned MTD", value: "₹11.0 Cr" },
  { label: "Disbursed MTD", value: "₹5.0 Cr" },
  { label: "Est. commission", value: "₹18.4 L" },
];

export default function DashboardPage() {
  return (
    <div>
      <section className="bg-ink px-4 py-16 text-white sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              Operations dashboard
            </p>
            <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              Applications, sanctions & disbursements
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65">
              Sample CRM + revenue tracking data for soft launch demos. Use{" "}
              <span className="text-signal">Demo data</span> on CIBIL, KARM SCORE or
              Apply to create a fresh reference, then return here to review the pipeline.
            </p>
          </div>
          <LinkButton href="/apply" className="bg-signal text-signal-foreground hover:bg-signal/90">
            New application
          </LinkButton>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {revenue.map((item) => (
            <div key={item.label} className="rounded-[1.35rem] border border-forest/10 bg-white px-5 py-4">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="mt-2 font-heading text-2xl font-semibold text-forest">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pipeline.map((item) => (
            <div key={item.stage} className={`rounded-[1.35rem] px-5 py-4 ${item.tone}`}>
              <p className="text-sm font-medium opacity-80">{item.stage}</p>
              <p className="mt-2 font-heading text-3xl font-semibold">{item.count}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white">
          <div className="border-b border-forest/10 px-5 py-4">
            <h2 className="font-heading text-xl font-semibold">Active cases</h2>
            <p className="text-sm text-muted-foreground">Sample profiles across product lines</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-mist/70 text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-medium">Reference</th>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">Product</th>
                  <th className="px-5 py-3 font-medium">KARM SCORE</th>
                  <th className="px-5 py-3 font-medium">Amount</th>
                  <th className="px-5 py-3 font-medium">Partner</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {cases.map((c) => (
                  <tr key={c.id} className="border-t border-forest/10">
                    <td className="px-5 py-4 font-medium">{c.id}</td>
                    <td className="px-5 py-4">{c.name}</td>
                    <td className="px-5 py-4">{c.product}</td>
                    <td className="px-5 py-4 font-semibold text-forest">{c.score}</td>
                    <td className="px-5 py-4">{c.amount}</td>
                    <td className="px-5 py-4">{c.partner}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-forest">
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
