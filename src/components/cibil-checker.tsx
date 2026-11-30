"use client";

import { useState } from "react";
import { Loader2, ShieldCheck } from "lucide-react";
import { DemoFillBar } from "@/components/demo-fill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  demoApplicants,
  type DemoApplicantKey,
} from "@/lib/demo-data";
import {
  computeDemoCibil,
  isValidPan,
  type CibilResult,
} from "@/lib/scoring";
import { LinkButton } from "@/components/link-button";

export function CibilChecker() {
  const [fullName, setFullName] = useState("");
  const [pan, setPan] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CibilResult | null>(null);

  function fillDemo(key: DemoApplicantKey) {
    const d = demoApplicants[key];
    setFullName(d.fullName);
    setPan(d.pan);
    setMobile(d.mobile);
    setError("");
    setResult(null);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const digits = mobile.replace(/\D/g, "").slice(-10);
    if (!fullName.trim()) {
      setError("Enter the name as on PAN.");
      return;
    }
    if (!isValidPan(pan)) {
      setError("Enter a valid PAN (e.g. ABCDE1234F).");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    const next = computeDemoCibil({ fullName, pan, mobile: digits });
    setResult(next);
    setLoading(false);
  }

  const scoreColor =
    !result
      ? ""
      : result.score >= 750
        ? "text-signal"
        : result.score >= 700
          ? "text-emerald-300"
          : result.score >= 650
            ? "text-amber-300"
            : "text-orange-300";

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <form
        onSubmit={onSubmit}
        className="space-y-5 rounded-[1.75rem] border border-forest/15 bg-white/90 p-6 shadow-[0_30px_80px_-48px_rgba(6,26,28,0.55)] sm:p-8"
      >
        <div className="flex items-start gap-3">
          <div className="grid size-11 place-items-center rounded-2xl bg-ink text-signal">
            <ShieldCheck className="size-5" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold">CIBIL score checker</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Demo check for financing readiness. Wire a live bureau API when credentials are ready.
            </p>
          </div>
        </div>

        <DemoFillBar
          onPick={fillDemo}
          hint="Pick a sample borrower, then tap Check CIBIL score."
        />

        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="As on PAN"
            className="h-11"
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="pan">PAN</Label>
            <Input
              id="pan"
              value={pan}
              onChange={(e) => setPan(e.target.value.toUpperCase())}
              placeholder="ABCDE1234F"
              className="h-11 uppercase"
              maxLength={10}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mobile">Mobile</Label>
            <Input
              id="mobile"
              inputMode="numeric"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="10-digit mobile"
              className="h-11"
            />
          </div>
        </div>

        {error ? (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : null}

        <Button
          type="submit"
          disabled={loading}
          className="h-11 w-full bg-forest text-primary-foreground hover:bg-forest/90"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Checking bureau simulation…
            </>
          ) : (
            "Check CIBIL score"
          )}
        </Button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Sample data only — not a live CIBIL / TransUnion pull. Consent and bureau
          integration come in the Phase 0 security controls from the roadmap.
        </p>
      </form>

      <div className="relative overflow-hidden rounded-[1.75rem] bg-ink p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -right-16 top-0 size-56 rounded-full bg-signal/25 blur-3xl animate-soft-pulse" />
        {!result ? (
          <div className="relative flex h-full min-h-72 flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              Score preview
            </p>
            <p className="mt-4 font-heading text-3xl font-semibold tracking-tight">
              Run a check to see your demo CIBIL band.
            </p>
            <p className="mt-3 text-sm text-white/65">
              Results feed into KARM SCORE and lender matching once the financing workflow is live.
            </p>
          </div>
        ) : (
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              Demo CIBIL · {result.reference}
            </p>
            <p className={`mt-4 font-heading text-6xl font-semibold tracking-tight ${scoreColor}`}>
              {result.score}
            </p>
            <p className="mt-2 text-lg text-white/80">{result.band}</p>
            <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
              {result.factors.map((f) => (
                <li key={f.label} className="rounded-2xl bg-white/5 px-4 py-3">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium">{f.label}</span>
                    <span
                      className={
                        f.status === "good"
                          ? "text-signal"
                          : f.status === "ok"
                            ? "text-white/70"
                            : "text-orange-300"
                      }
                    >
                      {f.status === "good" ? "Strong" : f.status === "ok" ? "Okay" : "Watch"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-white/55">{f.detail}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton
                href="/karm-score"
                className="bg-signal text-signal-foreground hover:bg-signal/90"
              >
                Build KARM SCORE
              </LinkButton>
              <LinkButton
                href="/apply"
                variant="outline"
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                Start application
              </LinkButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
