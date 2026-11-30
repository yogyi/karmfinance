"use client";

import { useMemo, useState } from "react";
import { DemoFillBar } from "@/components/demo-fill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  demoKarmProfiles,
  type DemoApplicantKey,
} from "@/lib/demo-data";
import { computeKarmScore, type KarmInputs } from "@/lib/scoring";
import { LinkButton } from "@/components/link-button";

const employmentLabels: Record<KarmInputs["employment"], string> = {
  salaried: "Salaried",
  "self-employed": "Self-employed",
  business: "Business owner",
  other: "Other",
};

export function KarmScoreForm() {
  const [form, setForm] = useState<KarmInputs>({
    monthlyIncome: 75000,
    employment: "salaried",
    yearsInJob: 3,
    bankVintageYears: 4,
    existingEmis: 12000,
    missedPayments12m: 0,
    hasBusinessDocs: false,
    hasBankStatements: true,
    hasIdProof: true,
  });
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => computeKarmScore(form), [form]);

  function update<K extends keyof KarmInputs>(key: K, value: KarmInputs[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSubmitted(true);
  }

  function fillDemo(key: DemoApplicantKey) {
    setForm(demoKarmProfiles[key].inputs);
    setSubmitted(true);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6 rounded-[1.75rem] border border-forest/15 bg-white/90 p-6 shadow-[0_30px_80px_-48px_rgba(6,26,28,0.55)] sm:p-8">
        <div>
          <h2 className="font-heading text-xl font-semibold">Profile inputs</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Financial, banking and documentation signals that power KARM SCORE.
          </p>
        </div>

        <DemoFillBar
          onPick={fillDemo}
          hint="Load Strong / Fair / Building sample profiles and watch the score update."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label>Employment type</Label>
            <Select
              value={form.employment}
              onValueChange={(v) => {
                if (v) update("employment", v as KarmInputs["employment"]);
              }}
            >
              <SelectTrigger className="h-11 w-full">
                <SelectValue>
                  {(value: string | null) =>
                    employmentLabels[(value as KarmInputs["employment"]) ?? "salaried"]
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="salaried">Salaried</SelectItem>
                <SelectItem value="self-employed">Self-employed</SelectItem>
                <SelectItem value="business">Business owner</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="income">Monthly income (₹)</Label>
            <Input
              id="income"
              type="number"
              className="h-11"
              value={form.monthlyIncome}
              onChange={(e) => update("monthlyIncome", Number(e.target.value) || 0)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="emis">Existing EMIs (₹ / mo)</Label>
            <Input
              id="emis"
              type="number"
              className="h-11"
              value={form.existingEmis}
              onChange={(e) => update("existingEmis", Number(e.target.value) || 0)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="job">Years in current work</Label>
            <Input
              id="job"
              type="number"
              className="h-11"
              value={form.yearsInJob}
              onChange={(e) => update("yearsInJob", Number(e.target.value) || 0)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bank">Bank account vintage (years)</Label>
            <Input
              id="bank"
              type="number"
              className="h-11"
              value={form.bankVintageYears}
              onChange={(e) => update("bankVintageYears", Number(e.target.value) || 0)}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="missed">Missed payments (last 12 months)</Label>
            <Input
              id="missed"
              type="number"
              className="h-11"
              value={form.missedPayments12m}
              onChange={(e) =>
                update("missedPayments12m", Number(e.target.value) || 0)
              }
            />
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium">Documentation ready</p>
          {(
            [
              ["hasIdProof", "ID / KYC proof"],
              ["hasBankStatements", "Bank statements (6–12 months)"],
              ["hasBusinessDocs", "Business / ITR documents"],
            ] as const
          ).map(([key, label]) => (
            <label
              key={key}
              className="flex cursor-pointer items-center gap-3 rounded-2xl border border-forest/10 bg-mist/60 px-4 py-3 text-sm"
            >
              <input
                type="checkbox"
                checked={form[key]}
                onChange={(e) => update(key, e.target.checked)}
                className="size-4 accent-[var(--forest)]"
              />
              {label}
            </label>
          ))}
        </div>

        <Button
          type="button"
          className="h-11 w-full bg-forest text-primary-foreground hover:bg-forest/90"
          onClick={() => setSubmitted(true)}
        >
          Refresh KARM SCORE
        </Button>
      </div>

      <div className="relative overflow-hidden rounded-[1.75rem] bg-ink p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -left-10 bottom-0 size-48 rounded-full bg-forest/50 blur-3xl" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
          KARM SCORE
        </p>
        <p className="mt-4 font-heading text-6xl font-semibold tracking-tight text-signal">
          {result.score}
        </p>
        <p className="mt-2 text-xl font-medium">{result.band}</p>
        <p className="mt-3 text-sm leading-relaxed text-white/70">{result.readiness}</p>

        <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
          {result.factors.map((f) => (
            <li key={f.label}>
              <div className="mb-1 flex justify-between text-xs">
                <span>{f.label}</span>
                <span className="text-white/60">
                  {f.points}/{f.max}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-signal transition-all duration-500"
                  style={{ width: `${(f.points / f.max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>

        {submitted ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton
              href="/cibil"
              className="bg-signal text-signal-foreground hover:bg-signal/90"
            >
              Check CIBIL
            </LinkButton>
            <LinkButton
              href="/apply"
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              Continue to apply
            </LinkButton>
          </div>
        ) : null}
      </div>
    </div>
  );
}
