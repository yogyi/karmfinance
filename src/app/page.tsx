import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Timer, Wallet } from "lucide-react";
import { LinkButton } from "@/components/link-button";
import { loanProducts, site, steps, testimonials } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[92vh] overflow-hidden bg-ink text-white">
        <Image
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2400&q=80"
          alt="Vehicle on an open road at dusk"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
        <div className="pointer-events-none absolute inset-0 kf-noise opacity-[0.12]" />

        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20">
          <p className="animate-rise font-heading text-5xl font-semibold tracking-tight text-signal sm:text-7xl md:text-8xl">
            KARM Finance
          </p>
          <h1 className="animate-rise-delay-1 mt-5 max-w-2xl font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Financing made simple for every vehicle.
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Fast digital approvals and transparent loans for new cars, used cars,
            and two-wheelers — matched to trusted lenders across India.
          </p>
          <div className="animate-rise-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton
              href="/apply"
              size="lg"
              className="h-12 bg-signal px-7 text-base text-signal-foreground hover:bg-signal/90"
            >
              Get loan quote
              <ArrowRight className="size-4" />
            </LinkButton>
            <LinkButton
              href="/emi"
              size="lg"
              variant="outline"
              className="h-12 border-white/25 bg-white/5 px-7 text-base text-white hover:bg-white/10 hover:text-white"
            >
              Estimate my EMI
            </LinkButton>
          </div>
          <p className="mt-6 text-sm text-white/55">
            Prefer a call?{" "}
            <a href={`tel:${site.phone}`} className="text-signal hover:underline">
              {site.phoneDisplay}
            </a>
          </p>
        </div>
      </section>

      <section className="border-b border-forest/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6">
          {[
            {
              icon: Timer,
              title: "Hours, not weeks",
              body: "Digital eligibility checks and partner desks that move fast.",
            },
            {
              icon: Wallet,
              title: "Clear EMI first",
              body: "See indicative EMIs before you share paperwork.",
            },
            {
              icon: ShieldCheck,
              title: "Transparent routing",
              body: "Matched to banks and NBFCs — no surprise charges from us.",
            },
          ].map((item) => (
            <div key={item.title} className="flex gap-4">
              <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-mist text-forest">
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
              Loan products
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              One desk for every vehicle you finance.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Pick a product, estimate EMI, and send a quote request — we handle
              lender matching and dealer coordination.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {loanProducts.map((loan) => (
              <Link
                key={loan.slug}
                href={`/loans#${loan.slug}`}
                className="group relative overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-36px_rgba(6,26,28,0.55)]"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={loan.image}
                    alt={loan.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                  <p className="absolute bottom-4 left-5 right-5 font-heading text-2xl font-semibold text-white">
                    {loan.title}
                  </p>
                </div>
                <div className="space-y-4 p-6">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {loan.summary}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-forest">
                      From {loan.rateFrom} p.a.
                    </span>
                    <span className="inline-flex items-center gap-1 text-ink/70 transition group-hover:text-forest">
                      Explore
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              How it works
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Three steps from curiosity to keys.
            </h2>
          </div>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <li
                key={step.n}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <p className="font-heading text-4xl font-semibold text-signal">
                  {step.n}
                </p>
                <h3 className="mt-4 font-heading text-xl font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <LinkButton
              href="/apply"
              size="lg"
              className="h-12 bg-signal px-7 text-signal-foreground hover:bg-signal/90"
            >
              Start my quote
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
              Voices
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Borrowers who wanted clarity — and got it.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="rounded-3xl border border-forest/10 bg-white p-6"
              >
                <p className="text-sm leading-relaxed text-ink/80">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-5 text-sm">
                  <p className="font-semibold text-ink">{t.name}</p>
                  <p className="text-muted-foreground">{t.place}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-forest/10 bg-white">
        <div className="pointer-events-none absolute -left-20 top-0 size-72 rounded-full bg-signal/30 blur-3xl animate-soft-pulse" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 py-20 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready when you are.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Share a few details and we&apos;ll return matched lender options with
              a clear EMI range — usually the same day.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton
              href="/apply"
              size="lg"
              className="h-12 bg-forest px-7 text-primary-foreground hover:bg-forest/90"
            >
              Get loan quote
            </LinkButton>
            <LinkButton href="/roadmap" size="lg" variant="outline" className="h-12 px-7">
              See 30-day plan
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
