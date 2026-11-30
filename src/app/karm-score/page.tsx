import type { Metadata } from "next";
import { KarmScoreForm } from "@/components/karm-score-form";

export const metadata: Metadata = {
  title: "KARM SCORE",
  description:
    "KARM SCORE — internal credit-readiness scoring from income, banking, history and documentation.",
};

export default function KarmScorePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ink px-4 py-16 text-white sm:px-6">
        <div className="pointer-events-none absolute -left-20 top-0 size-72 rounded-full bg-forest/40 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Phase 0 · Days 0–12
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            KARM SCORE — financing readiness engine
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            Gather financial, banking, income and documentation signals. Produce a
            structured readiness profile that feeds lender matching.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <KarmScoreForm />
      </section>
    </div>
  );
}
