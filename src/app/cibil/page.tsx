import type { Metadata } from "next";
import { CibilChecker } from "@/components/cibil-checker";

export const metadata: Metadata = {
  title: "CIBIL score checker",
  description:
    "Check a demo CIBIL score as part of KARM Finance credit intelligence and financing readiness.",
};

export default function CibilPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ink px-4 py-16 text-white sm:px-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(214,255,75,0.16),transparent_35%)]" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Credit bureau check
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            CIBIL score checker
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            Instant demo score to inform financing readiness. Live bureau pulls plug
            into the same flow once credentials and consent controls are live.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <CibilChecker />
      </section>
    </div>
  );
}
