"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DemoFillBar } from "@/components/demo-fill";
import {
  demoApplicants,
  type DemoApplicantKey,
} from "@/lib/demo-data";
import { site } from "@/lib/site";
import { LinkButton } from "@/components/link-button";

type FormState = {
  name: string;
  phone: string;
  city: string;
  product: string;
  amount: string;
  employment: string;
  income: string;
  notes: string;
};

const productLabels: Record<string, string> = {
  "loan-against-securities": "Loan against securities",
  "receivables-factoring": "Receivables / factoring",
  "mortgage-backed": "Mortgage-backed loans",
  "structured-credit": "Structured credit",
};

const employmentLabels: Record<string, string> = {
  salaried: "Salaried",
  "self-employed": "Self-employed",
  business: "Business owner",
};

export function QuoteForm() {
  const params = useSearchParams();
  const initialProduct = useMemo(() => {
    const p = params.get("product") ?? "loan-against-securities";
    return p in productLabels ? p : "loan-against-securities";
  }, [params]);
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    city: "",
    product: initialProduct,
    amount: "5000000",
    employment: "business",
    income: "",
    notes: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fillDemo(key: DemoApplicantKey) {
    const d = demoApplicants[key];
    setForm({
      name: d.fullName,
      phone: d.mobile,
      city: d.city,
      product: d.product,
      amount: d.amount,
      employment: d.employment,
      income: d.income,
      notes: d.notes,
    });
    setStatus("idle");
    setError("");
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (
      !form.name.trim() ||
      !/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, "").slice(-10))
    ) {
      setError("Please enter your name and a valid 10-digit mobile number.");
      setStatus("error");
      return;
    }
    if (!form.city.trim()) {
      setError("City helps us route the right partner desk.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { reference?: string };
      if (!res.ok) throw new Error("Request failed");
      setReference(data.reference ?? "KF-APP");
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Something went wrong. Call or WhatsApp the desk.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-[1.75rem] border border-forest/15 bg-white p-8 text-center shadow-[0_30px_80px_-48px_rgba(6,26,28,0.45)]">
        <CheckCircle2 className="mx-auto size-12 text-forest" />
        <h2 className="mt-4 font-heading text-2xl font-semibold text-ink">
          Application received
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          Thanks {form.name.split(" ")[0]}. Reference{" "}
          <span className="font-semibold text-ink">{reference}</span>. Our desk will
          assess your profile for financing options and call{" "}
          <span className="font-medium text-ink">{form.phone}</span>.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <LinkButton href="/dashboard" className="bg-forest text-primary-foreground hover:bg-forest/90">
            Open dashboard
          </LinkButton>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center justify-center rounded-lg border border-forest/20 px-3 text-sm font-medium"
          >
            WhatsApp desk
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-[1.75rem] border border-forest/15 bg-white p-6 shadow-[0_30px_80px_-48px_rgba(6,26,28,0.45)] sm:p-8"
    >
      <DemoFillBar
        onPick={fillDemo}
        hint="Fill a sample application, then submit to get a demo reference ID."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="As on KYC"
            className="h-11"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Mobile</Label>
          <Input
            id="phone"
            inputMode="numeric"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="h-11"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            value={form.city}
            onChange={(e) => update("city", e.target.value)}
            className="h-11"
            required
          />
        </div>
        <div className="space-y-2">
          <Label>Financing category</Label>
          <Select
            value={form.product}
            onValueChange={(v) => {
              if (v) update("product", v);
            }}
          >
            <SelectTrigger className="h-11 w-full">
              <SelectValue>
                {(value: string | null) =>
                  productLabels[value ?? "loan-against-securities"] ?? "Choose"
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="loan-against-securities">Loan against securities</SelectItem>
              <SelectItem value="receivables-factoring">Receivables / factoring</SelectItem>
              <SelectItem value="mortgage-backed">Mortgage-backed loans</SelectItem>
              <SelectItem value="structured-credit">Structured credit</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Employment</Label>
          <Select
            value={form.employment}
            onValueChange={(v) => {
              if (v) update("employment", v);
            }}
          >
            <SelectTrigger className="h-11 w-full">
              <SelectValue>
                {(value: string | null) =>
                  employmentLabels[value ?? "salaried"] ?? "Choose"
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="salaried">Salaried</SelectItem>
              <SelectItem value="self-employed">Self-employed</SelectItem>
              <SelectItem value="business">Business owner</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="amount">Required amount (₹)</Label>
          <Input
            id="amount"
            inputMode="numeric"
            value={form.amount}
            onChange={(e) => update("amount", e.target.value)}
            className="h-11"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="income">Monthly income (₹)</Label>
          <Input
            id="income"
            inputMode="numeric"
            value={form.income}
            onChange={(e) => update("income", e.target.value)}
            className="h-11"
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="notes">Notes (optional)</Label>
          <Textarea
            id="notes"
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="Purpose, existing facilities, preferred tenure…"
            rows={3}
          />
        </div>
      </div>

      {error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      ) : null}

      <Button
        type="submit"
        disabled={status === "loading"}
        className="h-11 w-full bg-forest text-primary-foreground hover:bg-forest/90"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Submitting…
          </>
        ) : (
          "Submit financing application"
        )}
      </Button>
    </form>
  );
}
