import Link from "next/link";
import {
  ArrowRight,
  Fingerprint,
  Gauge,
  Quote,
  Radar,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { LinkButton } from "@/components/link-button";
import {
  journey,
  modules,
  phases,
  principles,
  products,
  sectors,
  site,
  stats,
  testimonials,
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(214,255,75,0.18),transparent_45%),radial-gradient(ellipse_at_80%_0%,rgba(15,76,69,0.65),transparent_40%),linear-gradient(160deg,#061a1c_0%,#0a2f2c_55%,#061a1c_100%)]" />
        <div className="pointer-events-none absolute inset-0 kf-grid opacity-40" />
        <div className="pointer-events-none absolute -right-24 top-24 size-[28rem] rounded-full border border-signal/20 animate-soft-pulse" />

        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-16">
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.28em] text-signal/90">
            Secured · structured · score-led · {site.roadmapDate}
          </p>
          <p className="animate-rise mt-5 font-heading text-5xl font-semibold tracking-tight text-signal sm:text-7xl md:text-8xl">
            KARM Finance
          </p>
          <h1 className="animate-rise-delay-1 mt-5 max-w-3xl font-heading text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Capital with clarity — starting with KARM SCORE.
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/72 sm:text-lg">
            Credit intelligence, secured product lines, multi-lender routing and
            operations — built for MSMEs and growth businesses that need timely,
            structured capital.
          </p>
          <div className="animate-rise-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton
              href="/products"
              size="lg"
              className="h-12 bg-signal px-7 text-base text-signal-foreground hover:bg-signal/90"
            >
              Explore products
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
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="rounded-2xl bg-mist/70 px-4 py-4">
              <p className="font-heading text-2xl font-semibold text-forest">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-medium">{item.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-forest/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-3 sm:px-6">
          {[
            {
              icon: Gauge,
              title: "KARM SCORE first",
              body: "Readiness before routing — income, banking, docs and risk in one band.",
            },
            {
              icon: Fingerprint,
              title: "CIBIL + collateral",
              body: "Bureau check sits beside secured product underwriting signals.",
            },
            {
              icon: Workflow,
              title: "Match → sanction → track",
              body: "Lender matrix and dashboard keep every case visible.",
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
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                Focused products
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                Four secured lines. Built to scale.
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Inspired by institutional structured-credit playbooks — adapted for
                KARM&apos;s score-led, multi-lender mechanism.
              </p>
            </div>
            <LinkButton href="/products" variant="outline">
              View all products
            </LinkButton>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products#${product.slug}`}
                className="group rounded-[1.5rem] border border-forest/10 bg-white p-6 transition hover:-translate-y-1 hover:border-forest/30 hover:shadow-[0_24px_60px_-40px_rgba(6,26,28,0.5)]"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-forest/50">
                  {product.code}
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {product.short}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {product.highlights.slice(0, 2).map((h) => (
                    <span
                      key={h.label}
                      className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-forest"
                    >
                      {h.label}: {h.value}
                    </span>
                  ))}
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-forest">
                  Learn more
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Inquiry → capital
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            A clear path from first check to sanction tracking.
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {journey.map((step) => (
              <li
                key={step.day}
                className="rounded-[1.35rem] border border-white/10 bg-white/5 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal">
                  {step.day}
                </p>
                <h3 className="mt-3 font-heading text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                Principles
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight">
                Four commitments.
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Sample operating DNA for soft launch — tune with your committee.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {sectors.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-forest/15 bg-white px-3 py-1 text-xs font-medium text-forest"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {principles.map((p, i) => (
                <div
                  key={p.title}
                  className="rounded-[1.35rem] border border-forest/10 bg-white p-5"
                >
                  <p className="font-heading text-3xl font-semibold text-forest/25">
                    0{i + 1}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
              Voices
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Sample borrower stories
            </h2>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="rounded-[1.5rem] border border-forest/10 bg-mist/40 p-6"
              >
                <Quote className="size-5 text-forest/40" />
                <p className="mt-4 text-sm leading-relaxed text-ink/85">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-5">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                    {t.metric}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
          <div className="mt-8">
            <LinkButton href="/testimonials" variant="outline">
              More testimonials
            </LinkButton>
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
                Mechanism modules, ready to execute.
              </h2>
            </div>
            <LinkButton
              href="/roadmap"
              className="bg-signal text-signal-foreground hover:bg-signal/90"
            >
              Open full plan
            </LinkButton>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((mod) => (
              <Link
                key={mod.name}
                href={mod.href}
                className="rounded-[1.35rem] border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
              >
                <h3 className="font-heading text-lg font-semibold">{mod.name}</h3>
                <p className="mt-2 text-sm text-white/65">{mod.deliverable}</p>
              </Link>
            ))}
          </div>
          <ol className="mt-10 grid gap-3 md:grid-cols-4">
            {phases.map((phase, i) => (
              <li
                key={phase.id}
                className="rounded-2xl border border-white/10 px-4 py-4"
              >
                <p className="text-xs text-signal">
                  {String(i).padStart(2, "0")} · {phase.days}
                </p>
                <p className="mt-2 text-sm font-medium">{phase.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-forest/10 bg-white">
        <div className="pointer-events-none absolute right-0 top-0 size-72 rounded-full bg-signal/25 blur-3xl animate-soft-pulse" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 py-20 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-forest/15 bg-mist px-3 py-1 text-xs font-medium text-forest">
              <Radar className="size-3.5" />
              Start a conversation
            </div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Structure what comes next.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Run CIBIL + KARM SCORE, pick a product, submit an application — then
              track sanction on the dashboard.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton
              href="/apply"
              size="lg"
              className="h-12 bg-forest px-7 text-primary-foreground hover:bg-forest/90"
            >
              <ShieldCheck className="size-4" />
              Apply now
            </LinkButton>
            <LinkButton href="/karm-score" size="lg" variant="outline" className="h-12 px-7">
              Run KARM SCORE
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
