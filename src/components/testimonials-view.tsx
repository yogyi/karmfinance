"use client";

import { LinkButton } from "@/components/link-button";
import {
  MotionCard,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion/reveal";
import { testimonials } from "@/lib/site";

const extra = [
  {
    quote:
      "LAS against promoter shares funded a bolt-on acquisition without dumping equity into a weak window.",
    name: "Rohit Malhotra",
    role: "Promoter, specialty chemicals",
    metric: "₹4.5 Cr LAS",
  },
  {
    quote:
      "Mortgage-backed LRD matched our lease inflows — monthly stress dropped compared to a rigid EMI schedule.",
    name: "Priya Banerjee",
    role: "Director, commercial realty SPV",
    metric: "Cover 1.8x",
  },
  {
    quote:
      "Structured bridge closed a minority buyout when a bank term loan could not move in time.",
    name: "Kabir Sethi",
    role: "CEO, logistics platform",
    metric: "9-day path",
  },
];

export function TestimonialsView() {
  const all = [...testimonials, ...extra];
  return (
    <div>
      <section className="bg-ink px-4 py-16 text-white sm:px-6">
        <Reveal className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Client voices
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Sample outcomes across products
          </h1>
          <p className="mt-5 max-w-2xl text-base text-white/70">
            Illustrative stories for the soft-launch narrative — swap with live
            testimonials as cases clear.
          </p>
        </Reveal>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {all.map((t) => (
            <StaggerItem key={t.name}>
              <MotionCard>
                <blockquote className="rounded-[1.5rem] border border-forest/10 bg-white p-6">
                  <p className="text-sm leading-relaxed text-ink/85">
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
              </MotionCard>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 rounded-[2rem] bg-mist p-8 text-center">
          <h2 className="font-heading text-2xl font-semibold">
            Ready to structure yours?
          </h2>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <LinkButton
              href="/apply"
              className="bg-forest text-primary-foreground hover:bg-forest/90"
            >
              Start application
            </LinkButton>
            <LinkButton href="/products" variant="outline">
              Browse products
            </LinkButton>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
