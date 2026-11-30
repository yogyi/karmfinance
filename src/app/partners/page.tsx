import type { Metadata } from "next";
import { LinkButton } from "@/components/link-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Financing partners",
  description:
    "Multi-bank and NBFC partner framework for KARM Finance lender routing and DSA workflow.",
};

const pillars = [
  {
    title: "DSA onboarding",
    body: "Application submission workflow for partners feeding the KARM desk.",
  },
  {
    title: "Multi-institution framework",
    body: "Banks and NBFCs — no single-lender dependency for case processing.",
  },
  {
    title: "Eligibility mapping",
    body: "Map loan products against customer KARM SCORE and documentation.",
  },
  {
    title: "Lender-wise routing",
    body: "Route applications by partner rules, then track follow-up and escalation.",
  },
  {
    title: "Sanction & disbursement",
    body: "Track partner decisions through to disbursement on the dashboard.",
  },
  {
    title: "Commission & payouts",
    body: "Revenue tracking across partners once cases clear.",
  },
];

export default function PartnersPage() {
  return (
    <div>
      <section className="bg-ink px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Phase 2 · Days 19–24
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Financing partner integration & operations
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            Process financing cases through multiple institutions with routing,
            follow-up, sanction tracking and commission visibility.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-[1.5rem] border border-forest/10 bg-white p-6"
            >
              <h2 className="font-heading text-xl font-semibold">{p.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-[2rem] bg-ink p-8 text-white sm:p-10">
          <h2 className="font-heading text-2xl font-semibold">Partner with KARM</h2>
          <p className="mt-3 max-w-xl text-sm text-white/70">
            Banks, NBFCs and DSAs — reach the desk for onboarding and product mapping.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${site.email}?subject=Financing%20partner%20enquiry`}
              className={cn(
                buttonVariants(),
                "bg-signal text-signal-foreground hover:bg-signal/90",
              )}
            >
              Email partnerships
            </a>
            <LinkButton
              href="/apply"
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              Customer application
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
