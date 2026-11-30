import type { Metadata } from "next";
import { LinkButton } from "@/components/link-button";
import { modules, phases, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "30-day execution roadmap",
  description:
    "KARM Finance 30-day execution roadmap — KARM SCORE, financing workflow, partners and go-live.",
};

export default function RoadmapPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ink px-4 py-20 text-white sm:px-6">
        <div className="pointer-events-none absolute -right-16 top-8 size-64 rounded-full bg-signal/20 blur-3xl animate-soft-pulse" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            {site.roadmapDate} · {site.owner}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            KARM Finance — 30-day execution roadmap
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            Objective: complete the financing mechanism, KARM SCORE and operational
            workflow within 30 days. Execution only — product, mechanism, integrations,
            testing and launch.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/karm-score" className="bg-signal text-signal-foreground hover:bg-signal/90">
              Open KARM SCORE
            </LinkButton>
            <LinkButton
              href="/cibil"
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              CIBIL checker
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="rounded-[1.25rem] border border-forest/15 bg-white px-5 py-4 text-sm text-muted-foreground">
          Core priority: <span className="font-semibold text-ink">build the mechanism</span>,
          not the manpower plan.
        </p>

        <ol className="mt-10 space-y-6">
          {phases.map((week, index) => (
            <li
              key={week.id}
              className="grid gap-6 rounded-[1.75rem] border border-forest/10 bg-white p-6 sm:p-8 lg:grid-cols-[240px_1fr]"
            >
              <div>
                <p className="font-heading text-4xl font-semibold text-forest/25">
                  {String(index).padStart(2, "0")}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                  {week.days}
                </p>
                <h2 className="mt-4 font-heading text-xl font-semibold">{week.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{week.priority}</p>
              </div>
              <div>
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
                <p className="mt-5 rounded-2xl border border-dashed border-forest/20 px-4 py-3 text-sm text-muted-foreground">
                  Outcome: {week.outcome}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14">
          <h2 className="font-heading text-2xl font-semibold">Module deliverables</h2>
          <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-forest/10 bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-mist/80 text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-medium">Module</th>
                  <th className="px-5 py-3 font-medium">Deliverable</th>
                </tr>
              </thead>
              <tbody>
                {modules.map((m) => (
                  <tr key={m.name} className="border-t border-forest/10">
                    <td className="px-5 py-4 font-semibold text-forest">{m.name}</td>
                    <td className="px-5 py-4 text-muted-foreground">{m.deliverable}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
