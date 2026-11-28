"use client";

import { useMemo, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LinkButton } from "@/components/link-button";

function formatInr(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function calcEmi(principal: number, annualRate: number, months: number) {
  if (months <= 0) return 0;
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

const ratePresets: Record<string, number> = {
  "new-car": 9.75,
  "used-car": 11.25,
  "two-wheeler": 10.5,
  commercial: 12,
};

export function EmiCalculator({
  defaultProduct = "new-car",
}: {
  defaultProduct?: keyof typeof ratePresets;
}) {
  const [product, setProduct] = useState<string>(defaultProduct);
  const [amount, setAmount] = useState(600000);
  const [tenure, setTenure] = useState(48);
  const rate = ratePresets[product] ?? 10.5;

  const emi = useMemo(() => calcEmi(amount, rate, tenure), [amount, rate, tenure]);
  const total = emi * tenure;
  const interest = total - amount;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-7 rounded-3xl border border-forest/15 bg-white/80 p-6 shadow-[0_20px_60px_-40px_rgba(6,26,28,0.45)] sm:p-8">
        <div className="space-y-2">
          <Label htmlFor="product">Loan product</Label>
          <Select
            value={product}
            onValueChange={(value) => {
              if (value) setProduct(value);
            }}
          >
            <SelectTrigger id="product" className="h-11 w-full">
              <SelectValue>
                {(value: string | null) =>
                  ({
                    "new-car": "New car",
                    "used-car": "Used car",
                    "two-wheeler": "Two-wheeler",
                    commercial: "Commercial",
                  }[value ?? ""] ?? "Choose product")
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="new-car">New car</SelectItem>
              <SelectItem value="used-car">Used car</SelectItem>
              <SelectItem value="two-wheeler">Two-wheeler</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <div className="flex items-end justify-between gap-3">
            <Label>Loan amount</Label>
            <p className="font-heading text-lg font-semibold text-forest">
              {formatInr(amount)}
            </p>
          </div>
          <Slider
            min={50000}
            max={3000000}
            step={10000}
            value={amount}
            onValueChange={(v) =>
              setAmount(typeof v === "number" ? v : (v[0] ?? amount))
            }
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>₹50,000</span>
            <span>₹30 Lakh</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-end justify-between gap-3">
            <Label>Tenure</Label>
            <p className="font-heading text-lg font-semibold text-forest">
              {tenure} months
            </p>
          </div>
          <Slider
            min={12}
            max={84}
            step={6}
            value={tenure}
            onValueChange={(v) =>
              setTenure(typeof v === "number" ? v : (v[0] ?? tenure))
            }
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>12 mo</span>
            <span>84 mo</span>
          </div>
        </div>

        <p className="rounded-2xl bg-mist px-4 py-3 text-sm text-muted-foreground">
          Indicative rate from{" "}
          <span className="font-semibold text-forest">{rate}% p.a.</span> Final
          offers depend on credit profile, lender policy, and documentation.
        </p>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-signal/20 blur-2xl animate-soft-pulse" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal">
          Estimated EMI
        </p>
        <p className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          {formatInr(emi)}
          <span className="ml-2 text-base font-medium text-white/55">/ month</span>
        </p>
        <dl className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-white/60">Principal</dt>
            <dd className="font-medium">{formatInr(amount)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-white/60">Total interest</dt>
            <dd className="font-medium">{formatInr(interest)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-white/60">Total payable</dt>
            <dd className="font-medium">{formatInr(total)}</dd>
          </div>
        </dl>
        <LinkButton
          href={`/apply?product=${product}&amount=${amount}&tenure=${tenure}`}
          className="mt-8 w-full bg-signal text-signal-foreground hover:bg-signal/90"
        >
          Continue to quote
        </LinkButton>
      </div>
    </div>
  );
}
