import type { Metadata } from "next";
import { LinkButton } from "@/components/link-button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "KARM Finance simplifies vehicle loans across India with fast approvals and transparent terms.",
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
            Financing India&apos;s future — one clear vehicle loan at a time.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70">
            We simplify vehicle loans with fast approvals and transparent terms.
            Borrowers get clarity on EMI and eligibility; dealers and lenders get
            a reliable digital desk.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          {[
            {
              title: "Speed with judgment",
              body: "Digital workflows that move quickly without skipping the checks that protect borrowers and partners.",
            },
            {
              title: "Transparency first",
              body: "Indicative rates, tenure ranges, and next steps shown upfront — before paperwork piles up.",
            },
            {
              title: "Human follow-through",
              body: "A real desk on phone and WhatsApp from quote to disbursal, not a black-box form.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-forest/10 bg-white p-6"
            >
              <h2 className="font-heading text-xl font-semibold">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-[2rem] border border-forest/10 bg-white p-8 sm:p-10">
          <h2 className="font-heading text-2xl font-semibold">Talk to us</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Whether you are buying your next vehicle or partnering as a dealer or
            lender, we are easy to reach.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton href="/apply" className="bg-forest text-primary-foreground hover:bg-forest/90">
              Get a quote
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
