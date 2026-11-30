"use client";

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
import { motion, useReducedMotion } from "motion/react";
import { LinkButton } from "@/components/link-button";
import {
  MotionCard,
  MotionPressable,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion/reveal";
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

const easeOut = [0.22, 1, 0.36, 1] as const;

/** Slide-up only — keep opacity at 1 so content never blanks. */
const heroContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const heroItem = {
  hidden: { y: 16 },
  visible: {
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
};

export function HomeView() {
  const reduce = useReducedMotion();

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(214,255,75,0.18),transparent_45%),radial-gradient(ellipse_at_80%_0%,rgba(15,76,69,0.65),transparent_40%),linear-gradient(160deg,#061a1c_0%,#0a2f2c_55%,#061a1c_100%)]" />
        <div className="pointer-events-none absolute inset-0 kf-grid opacity-40" />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-24 size-[28rem] rounded-full border border-signal/20"
          animate={
            reduce
              ? { opacity: 0.4 }
              : {
                  scale: [1, 1.04, 1],
                  opacity: [0.35, 0.55, 0.35],
                }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-16"
          data-kf-motion
          style={{ opacity: 1 }}
          variants={heroContainer}
          initial={reduce ? false : "hidden"}
          animate="visible"
        >
          <motion.p
            variants={heroItem}
            data-kf-motion
            style={{ opacity: 1 }}
            className="text-xs font-semibold uppercase tracking-[0.28em] text-signal/90"
          >
            Secured · structured · score-led · {site.roadmapDate}
          </motion.p>
          <motion.p
            variants={heroItem}
            data-kf-motion
            style={{ opacity: 1 }}
            className="mt-5 font-heading text-5xl font-semibold tracking-tight text-signal sm:text-7xl md:text-8xl"
          >
            KARM Finance
          </motion.p>
          <motion.h1
            variants={heroItem}
            data-kf-motion
            style={{ opacity: 1 }}
            className="mt-5 max-w-3xl font-heading text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl"
          >
            Capital with clarity — starting with KARM SCORE.
          </motion.h1>
          <motion.p
            variants={heroItem}
            data-kf-motion
            style={{ opacity: 1 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-white/72 sm:text-lg"
          >
            Credit intelligence, secured product lines, multi-lender routing and
            operations — built for MSMEs and growth businesses that need timely,
            structured capital.
          </motion.p>
          <motion.div
            variants={heroItem}
            data-kf-motion
            style={{ opacity: 1 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <MotionPressable>
              <LinkButton
                href="/products"
                size="lg"
                className="h-12 bg-signal px-7 text-base text-signal-foreground hover:bg-signal/90"
              >
                Explore products
                <ArrowRight className="size-4" />
              </LinkButton>
            </MotionPressable>
            <MotionPressable>
              <LinkButton
                href="/cibil"
                size="lg"
                variant="outline"
                className="h-12 border-white/25 bg-white/5 px-7 text-base text-white hover:bg-white/10 hover:text-white"
              >
                Check CIBIL score
              </LinkButton>
            </MotionPressable>
          </motion.div>
        </motion.div>
      </section>

      <section className="border-b border-forest/10 bg-white">
        <Stagger className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {stats.map((item) => (
            <StaggerItem key={item.label}>
              <div className="rounded-2xl bg-mist/70 px-4 py-4">
                <p className="font-heading text-2xl font-semibold text-forest">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-medium">{item.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="border-b border-forest/10 bg-white">
        <Stagger className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-3 sm:px-6">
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
            <StaggerItem key={item.title}>
              <div className="flex gap-4">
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
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="relative kf-grid">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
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
          </Reveal>
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
            {products.map((product) => (
              <StaggerItem key={product.slug}>
                <MotionCard className="h-full">
                  <Link
                    href={`/products#${product.slug}`}
                    className="group block rounded-[1.5rem] border border-forest/10 bg-white p-6 transition hover:border-forest/30 hover:shadow-[0_24px_60px_-40px_rgba(6,26,28,0.5)]"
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
                </MotionCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              Inquiry → capital
            </p>
            <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              A clear path from first check to sanction tracking.
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-4 md:grid-cols-4">
            {journey.map((step) => (
              <StaggerItem key={step.day}>
                <div className="rounded-[1.35rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal">
                    {step.day}
                  </p>
                  <h3 className="mt-3 font-heading text-lg font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {step.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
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
            </Reveal>
            <Stagger className="grid gap-4 sm:grid-cols-2">
              {principles.map((p, i) => (
                <StaggerItem key={p.title} variant="scale">
                  <div className="rounded-[1.35rem] border border-forest/10 bg-white p-5">
                    <p className="font-heading text-3xl font-semibold text-forest/25">
                      0{i + 1}
                    </p>
                    <h3 className="mt-2 font-heading text-lg font-semibold">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
              Voices
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Sample borrower stories
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-5 lg:grid-cols-3">
            {testimonials.map((t) => (
              <StaggerItem key={t.name}>
                <blockquote className="rounded-[1.5rem] border border-forest/10 bg-mist/40 p-6">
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
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-8">
            <LinkButton href="/testimonials" variant="outline">
              More testimonials
            </LinkButton>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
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
          </Reveal>
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((mod) => (
              <StaggerItem key={mod.name}>
                <Link
                  href={mod.href}
                  className="block rounded-[1.35rem] border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
                >
                  <h3 className="font-heading text-lg font-semibold">{mod.name}</h3>
                  <p className="mt-2 text-sm text-white/65">{mod.deliverable}</p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          <Stagger className="mt-10 grid gap-3 md:grid-cols-4">
            {phases.map((phase, i) => (
              <StaggerItem key={phase.id}>
                <div className="rounded-2xl border border-white/10 px-4 py-4">
                  <p className="text-xs text-signal">
                    {String(i).padStart(2, "0")} · {phase.days}
                  </p>
                  <p className="mt-2 text-sm font-medium">{phase.title}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-forest/10 bg-white">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 size-72 rounded-full bg-signal/25 blur-3xl"
          animate={
            reduce
              ? undefined
              : { scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <Reveal className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 py-20 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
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
            <LinkButton
              href="/karm-score"
              size="lg"
              variant="outline"
              className="h-12 px-7"
            >
              Run KARM SCORE
            </LinkButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
