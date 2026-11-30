import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/quote-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Financing application",
  description:
    "Submit a KARM Finance application — profile assessment, documentation path and lender matching.",
};

function FormFallback() {
  return (
    <div className="h-[28rem] animate-pulse rounded-[1.75rem] border border-forest/10 bg-white/70" />
  );
}

export default function ApplyPage() {
  return (
    <div>
      <section className="bg-ink px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Phase 1 · Application workflow
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Enter the KARM Finance ecosystem
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            Submit your profile for financing assessment. Prefer talking? Call{" "}
            <a href={`tel:${site.phone}`} className="text-signal hover:underline">
              {site.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="space-y-5">
          <div className="rounded-[1.5rem] border border-forest/10 bg-white p-6">
            <h2 className="font-heading text-xl font-semibold">Workflow</h2>
            <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>1. Capture basic profile and financing need.</li>
              <li>2. Run KARM SCORE / CIBIL signals.</li>
              <li>3. Collect documents and route to matched lenders.</li>
              <li>4. Track sanction and disbursement on the dashboard.</li>
            </ol>
          </div>
          <div className="rounded-[1.5rem] bg-forest p-6 text-primary-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-signal">
              Desk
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
