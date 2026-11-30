import type { Metadata } from "next";
import { LinkButton } from "@/components/link-button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "KARM Finance builds the financing mechanism — KARM SCORE, workflows, multi-lender operations.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ink px-4 py-20 text-white sm:px-6">
        <div className="pointer-events-none absolute inset-0 kf-grid opacity-30" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            About KARM Finance
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Financing mechanism first. Manpower later.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70">
            Guided by the 30-day execution roadmap ({site.roadmapDate}, {site.owner}):
            complete KARM SCORE, customer workflows, partner integrations and launch
            readiness — not a vehicle showcase site.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          {[
            {
              title: "Credit intelligence",
              body: "KARM SCORE plus CIBIL signals organise financing readiness before applications scatter.",
            },
            {
              title: "Operational workflow",
              body: "Application, verification, CRM status, lender matching and disbursement tracking.",
            },
            {
              title: "Multi-partner rails",
              body: "Banks and NBFCs with routing, escalation and commission visibility.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-[1.5rem] border border-forest/10 bg-white p-6"
            >
              <h2 className="font-heading text-xl font-semibold">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-14 rounded-[2rem] border border-forest/10 bg-white p-8 sm:p-10">
          <h2 className="font-heading text-2xl font-semibold">Talk to the desk</h2>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            Soft launch and live processing start after Phase 3 testing.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton href="/apply" className="bg-forest text-primary-foreground hover:bg-forest/90">
              Start application
            </LinkButton>
            <a
              href={`tel:${site.phone}`}
              className="text-sm font-medium text-forest hover:underline"
            >
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
