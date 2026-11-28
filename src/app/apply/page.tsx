import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/quote-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a loan quote",
  description:
    "Request a KARM Finance vehicle loan quote. We match you with lenders and call back with clear EMI options.",
};

function FormFallback() {
  return (
    <div className="h-[28rem] animate-pulse rounded-3xl border border-forest/10 bg-white/70" />
  );
}

export default function ApplyPage() {
  return (
    <div>
      <section className="bg-ink px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Loan quote
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Tell us what you need. We&apos;ll bring the offers.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            No hard credit pull for this first step. Prefer talking? Call{" "}
            <a href={`tel:${site.phone}`} className="text-signal hover:underline">
              {site.phoneDisplay}
            </a>{" "}
            or message us on WhatsApp.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="space-y-5">
          <div className="rounded-3xl border border-forest/10 bg-white p-6">
            <h2 className="font-heading text-xl font-semibold">What happens next</h2>
            <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>1. We review your basics the same day.</li>
              <li>2. A specialist calls with matched lender options.</li>
              <li>3. You choose an offer and we coordinate documents + dealer desk.</li>
            </ol>
          </div>
          <div className="rounded-3xl bg-forest p-6 text-primary-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-signal">
              Need help now?
            </p>
            <p className="mt-3 font-heading text-2xl font-semibold">
              {site.phoneDisplay}
            </p>
            <p className="mt-2 text-sm text-white/75">{site.email}</p>
          </div>
        </aside>
        <Suspense fallback={<FormFallback />}>
          <QuoteForm />
        </Suspense>
      </section>
    </div>
  );
}
