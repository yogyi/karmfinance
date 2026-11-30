import Link from "next/link";
import {
  ArrowRight,
  Fingerprint,
  Gauge,
  Layers3,
  Radar,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { LinkButton } from "@/components/link-button";
import { financingCategories, modules, phases, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(214,255,75,0.18),transparent_45%),radial-gradient(ellipse_at_80%_0%,rgba(15,76,69,0.65),transparent_40%),linear-gradient(160deg,#061a1c_0%,#0a2f2c_55%,#061a1c_100%)]" />
        <div className="pointer-events-none absolute inset-0 kf-grid opacity-40" />
        <div className="pointer-events-none absolute -right-24 top-24 size-[28rem] rounded-full border border-signal/20 animate-soft-pulse" />
        <div className="pointer-events-none absolute right-16 top-40 size-40 rounded-full bg-signal/15 blur-2xl animate-soft-pulse" />

        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20">
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.28em] text-signal/90">
            30-day execution · {site.roadmapDate} · {site.owner}
          </p>
          <p className="animate-rise mt-5 font-heading text-5xl font-semibold tracking-tight text-signal sm:text-7xl md:text-8xl">
            KARM Finance
          </p>
          <h1 className="animate-rise-delay-1 mt-5 max-w-3xl font-heading text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Build the financing mechanism — starting with KARM SCORE.
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/72 sm:text-lg">
            Credit intelligence, customer profiling, application workflow, multi-lender
            matching and operations — executed in 30 days. Not a vehicle catalogue:
            the core priority is the mechanism.
          </p>
          <div className="animate-rise-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton
              href="/karm-score"
              size="lg"
              className="h-12 bg-signal px-7 text-base text-signal-foreground hover:bg-signal/90"
            >
              Run KARM SCORE
              <ArrowRight className="size-4" />
            </LinkButton>
            <LinkButton
              href="/cibil"
              size="lg"
              variant="outline"
              className="h-12 border-white/25 bg-white/5 px-7 text-base text-white hover:bg-white/10 hover:text-white"
            >
              Check CIBIL score
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="border-b border-forest/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-3 sm:px-6">
          {[
            {
              icon: Gauge,
              title: "KARM SCORE first",
              body: "Phase 0 builds credit-readiness scoring before manpower sprawl.",
            },
            {
              icon: Fingerprint,
              title: "CIBIL + profile",
              body: "Bureau check and financial data feed one financing-readiness view.",
            },
            {
              icon: Workflow,
              title: "Apply → match → track",
              body: "Application workflow, lender matrix and dashboard in one path.",
            },
          ].map((item) => (
            <div key={item.title} className="flex gap-4">
              <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-mist text-forest">
                <item.icon className="size-5" />
              </div>
              <div>
                <h2 className="font-heading text-lg font-semibold">{item.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative kf-grid">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
              Core modules
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Mechanism over brochureware.
            </h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((mod) => (
              <Link
                key={mod.name}
                href={mod.href}
                className="group rounded-[1.5rem] border border-forest/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-forest/30 hover:shadow-[0_24px_60px_-40px_rgba(6,26,28,0.5)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading text-xl font-semibold">{mod.name}</h3>
                  <ArrowRight className="size-4 text-forest opacity-0 transition group-hover:opacity-100" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {mod.deliverable}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                30-day roadmap
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                Four phases. One financing engine.
              </h2>
            </div>
            <LinkButton
              href="/roadmap"
              className="bg-signal text-signal-foreground hover:bg-signal/90"
            >
              Open full plan
            </LinkButton>
          </div>
          <ol className="mt-12 grid gap-4 md:grid-cols-2">
            {phases.map((phase, i) => (
              <li
                key={phase.id}
                className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <p className="font-heading text-4xl font-semibold text-signal/40">
                  {String(i).padStart(2, "0")}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-signal">
                  {phase.days}
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold">{phase.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {phase.outcome}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
              Financing categories
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Product matrix, not a single vehicle desk.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {financingCategories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-[1.5rem] border border-forest/10 bg-white p-6"
              >
                <div className="mb-4 grid size-10 place-items-center rounded-xl bg-mist text-forest">
                  <Layers3 className="size-4" />
                </div>
                <h3 className="font-heading text-xl font-semibold">{cat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cat.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-forest/10 bg-white">
        <div className="pointer-events-none absolute right-0 top-0 size-72 rounded-full bg-signal/25 blur-3xl animate-soft-pulse" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 py-20 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-forest/15 bg-mist px-3 py-1 text-xs font-medium text-forest">
              <Radar className="size-3.5" />
              Soft-launch ready path
            </div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Score. Apply. Route. Track.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Start with CIBIL + KARM SCORE, submit an application, then watch status
              on the operations dashboard — the Phase 0–3 loop from the roadmap.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton
              href="/cibil"
              size="lg"
              className="h-12 bg-forest px-7 text-primary-foreground hover:bg-forest/90"
            >
              <ShieldCheck className="size-4" />
              CIBIL checker
            </LinkButton>
            <LinkButton href="/apply" size="lg" variant="outline" className="h-12 px-7">
              Apply now
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
