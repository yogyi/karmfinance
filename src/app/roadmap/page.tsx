import type { Metadata } from "next";
import { LinkButton } from "@/components/link-button";
import { roadmap } from "@/lib/site";

export const metadata: Metadata = {
  title: "30-day execution roadmap",
  description:
    "KARM Finance 30-day execution plan — foundation, customer journey, ops depth, and scale.",
};

export default function RoadmapPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ink px-4 py-20 text-white sm:px-6">
        <div className="pointer-events-none absolute -right-16 top-8 size-64 rounded-full bg-signal/20 blur-3xl animate-soft-pulse" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Execution plan
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            KARM Finance — 30-day execution roadmap
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            A focused month to stand up the customer journey, partner rails, and
            conversion loops that power transparent vehicle financing.
          </p>
          <div className="mt-8">
            <LinkButton href="/apply" className="bg-signal text-signal-foreground hover:bg-signal/90">
              Use the live quote flow
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <ol className="space-y-6">
          {roadmap.map((week, index) => (
            <li
              key={week.week}
              className="grid gap-6 rounded-[1.75rem] border border-forest/10 bg-white p-6 sm:p-8 lg:grid-cols-[220px_1fr]"
            >
              <div>
                <p className="font-heading text-4xl font-semibold text-forest/25">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                  {week.week}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{week.days}</p>
                <h2 className="mt-4 font-heading text-xl font-semibold">
                  {week.title}
                </h2>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {week.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl bg-mist px-4 py-3 text-sm leading-relaxed text-ink/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-[2rem] border border-dashed border-forest/25 bg-mist/60 p-8 text-center">
          <p className="text-sm text-muted-foreground">
            This plan reflects the attached 30-day roadmap. Share the original PDF
            or voice notes again if you want week-by-week tasks tuned further —
            the quote, EMI, and product flows above are already live for the
            customer slice.
          </p>
        </div>
      </section>
    </div>
  );
}
