import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { LinkButton } from "@/components/link-button";
import { loanProducts } from "@/lib/site";

export const metadata: Metadata = {
  title: "Loan products",
  description:
    "New car, used car, two-wheeler, and commercial vehicle loans with transparent rates and fast digital approvals.",
};

export default function LoansPage() {
  return (
    <div>
      <section className="bg-ink px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Loan products
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Financing solutions tailored for every vehicle and need.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            Compare products, check indicative rates, and jump straight into a
            quote or EMI estimate.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6">
        {loanProducts.map((loan, index) => (
          <article
            id={loan.slug}
            key={loan.slug}
            className="scroll-mt-24 grid items-center gap-8 lg:grid-cols-2"
          >
            <div
              className={`relative h-72 overflow-hidden rounded-[1.75rem] sm:h-96 ${
                index % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <Image
                src={loan.image}
                alt={loan.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
            </div>
            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <h2 className="font-heading text-3xl font-semibold tracking-tight">
                {loan.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {loan.summary}
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-white p-4 border border-forest/10">
                  <dt className="text-muted-foreground">Rates from</dt>
                  <dd className="mt-1 font-heading text-xl font-semibold text-forest">
                    {loan.rateFrom}
                  </dd>
                </div>
                <div className="rounded-2xl bg-white p-4 border border-forest/10">
                  <dt className="text-muted-foreground">Tenure</dt>
                  <dd className="mt-1 font-heading text-xl font-semibold text-forest">
                    {loan.tenure}
                  </dd>
                </div>
              </dl>
              <ul className="mt-6 space-y-2">
                {loan.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-forest" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <LinkButton href={`/apply?product=${loan.slug}`} className="bg-forest text-primary-foreground hover:bg-forest/90">
                  Apply for quote
                </LinkButton>
                <LinkButton href={`/emi?product=${loan.slug}`} variant="outline">
                  Calculate EMI
                </LinkButton>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
