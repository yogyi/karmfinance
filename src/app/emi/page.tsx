import type { Metadata } from "next";
import { Suspense } from "react";
import { EmiCalculator } from "@/components/emi-calculator";

export const metadata: Metadata = {
  title: "EMI calculator",
  description:
    "Estimate monthly EMI for new car, used car, two-wheeler, and commercial vehicle loans.",
};

function CalculatorFallback() {
  return (
    <div className="h-80 animate-pulse rounded-3xl border border-forest/10 bg-white/60" />
  );
}

async function CalculatorFromParams({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const params = await searchParams;
  const product = (params.product ?? "new-car") as
    | "new-car"
    | "used-car"
    | "two-wheeler"
    | "commercial";
  return <EmiCalculator defaultProduct={product} />;
}

export default function EmiPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  return (
    <div>
      <section className="bg-ink px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            EMI calculator
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            See your monthly number before you apply.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            Slide amount and tenure for an indicative EMI. Continue to a quote when
            the number feels right.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <Suspense fallback={<CalculatorFallback />}>
          <CalculatorFromParams searchParams={searchParams} />
        </Suspense>
      </section>
    </div>
  );
}
