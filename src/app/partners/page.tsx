import type { Metadata } from "next";
import { LinkButton } from "@/components/link-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { partners, site, testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Banks, NBFCs, and dealer partners powering KARM Finance vehicle loan growth across India.",
};

export default function PartnersPage() {
  return (
    <div>
      <section className="bg-ink px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Partners
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Lender and dealer rails that make approvals feel effortless.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            Financing India&apos;s vehicles with speed, trust, and transparency —
            powered by partners who care about the same outcomes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          {partners.map((partner) => (
            <div
              key={partner.title}
              className="rounded-3xl border border-forest/10 bg-white p-7"
            >
              <h2 className="font-heading text-2xl font-semibold">{partner.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {partner.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="font-heading text-3xl font-semibold tracking-tight">
            What customers say
          </h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="rounded-3xl border border-forest/10 bg-white p-6"
              >
                <p className="text-sm leading-relaxed text-ink/80">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-5 text-sm">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-muted-foreground">{t.place}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-[2rem] bg-ink p-8 text-white sm:p-10">
          <h2 className="font-heading text-2xl font-semibold">
            Partner with KARM Finance
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
            Dealers and lenders: reach our desk for onboarding, integration, and
            lead routing conversations.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${site.email}?subject=Partnership%20enquiry`}
              className={cn(buttonVariants(), "bg-signal text-signal-foreground hover:bg-signal/90")}
            >
              Email partnerships
            </a>
            <LinkButton
              href="/apply"
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              Customer quote form
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
