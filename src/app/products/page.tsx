import type { Metadata } from "next";
import { Check } from "lucide-react";
import { LinkButton } from "@/components/link-button";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "KARM Finance secured products — loan against securities, receivables factoring, mortgage-backed loans and structured credit.",
};

export default function ProductsPage() {
  return (
    <div>
      <section className="bg-ink px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Focused solutions
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Structured credit, built to scale
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            Four secured product lines with sample ticket sizes, turnaround bands and
            document checklists — then scored and routed through KARM SCORE.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-14 px-4 py-16 sm:px-6">
        {products.map((product) => (
          <article
            id={product.slug}
            key={product.slug}
            className="scroll-mt-24 rounded-[1.75rem] border border-forest/10 bg-white p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-forest/50">
                  {product.code}
                </p>
                <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight">
                  {product.title}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {product.summary}
                </p>
              </div>
              <LinkButton
                href={`/apply?product=${product.slug}`}
                className="bg-forest text-primary-foreground hover:bg-forest/90"
              >
                Apply for this facility
              </LinkButton>
            </div>

            <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {product.highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-2xl bg-mist px-4 py-3"
                >
                  <dt className="text-xs text-muted-foreground">{h.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-forest">{h.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="font-heading text-lg font-semibold">What you get</h3>
                <ul className="mt-4 space-y-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-ink/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-forest" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold">Starter docs</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {product.docs.map((d) => (
                    <li
                      key={d}
                      className="rounded-full border border-forest/15 px-3 py-1.5 text-xs font-medium"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-muted-foreground">
                  Figures are sample operating bands for UX — replace with final credit
                  policy once partners lock terms.
                </p>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
