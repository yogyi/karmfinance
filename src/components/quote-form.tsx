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
import { site } from "@/lib/site";

type FormState = {
  name: string;
  phone: string;
  city: string;
  product: string;
  amount: string;
  tenure: string;
  employment: string;
  notes: string;
};

export function QuoteForm() {
  const params = useSearchParams();
  const initial = useMemo<FormState>(
    () => ({
      name: "",
      phone: "",
      city: "",
      product: params.get("product") ?? "new-car",
      amount: params.get("amount") ?? "600000",
      tenure: params.get("tenure") ?? "48",
      employment: "salaried",
      notes: "",
    }),
    [params],
  );

  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, "").slice(-10))) {
      setError("Please enter your name and a valid 10-digit Indian mobile number.");
      setStatus("error");
      return;
    }
    if (!form.city.trim()) {
      setError("Please share your city so we can route the right partner desk.");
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
      if (!res.ok) throw new Error("Request failed");
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Something went wrong. Call us or try WhatsApp — we are online.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-3xl border border-forest/15 bg-white p-8 text-center shadow-[0_20px_60px_-40px_rgba(6,26,28,0.45)]">
        <CheckCircle2 className="mx-auto size-12 text-forest" />
        <h2 className="mt-4 font-heading text-2xl font-semibold text-ink">
          Quote request received
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          Thanks {form.name.split(" ")[0]}. Our desk will call{" "}
          <span className="font-medium text-ink">{form.phone}</span> shortly with
          matched lender options. Prefer WhatsApp? Message us anytime.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center justify-center rounded-lg bg-forest px-2.5 text-sm font-medium text-primary-foreground hover:bg-forest/90"
          >
            Continue on WhatsApp
          </a>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setStatus("idle");
              setForm(initial);
            }}
          >
            Submit another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-3xl border border-forest/15 bg-white p-6 shadow-[0_20px_60px_-40px_rgba(6,26,28,0.45)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="As on your PAN"
            className="h-11"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Mobile number</Label>
          <Input
            id="phone"
            inputMode="numeric"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="10-digit mobile"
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
            placeholder="Delhi, Mumbai, Pune…"
            className="h-11"
            required
          />
        </div>
        <div className="space-y-2">
          <Label>Vehicle type</Label>
          <Select
            value={form.product}
            onValueChange={(v) => {
              if (v) update("product", v);
            }}
          >
            <SelectTrigger className="h-11 w-full">
              <SelectValue>
                {(value: string | null) =>
                  ({
                    "new-car": "New car",
                    "used-car": "Used car",
                    "two-wheeler": "Two-wheeler",
                    commercial: "Commercial",
                  }[value ?? ""] ?? "Choose type")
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
                  ({
                    salaried: "Salaried",
                    "self-employed": "Self-employed",
                    business: "Business owner",
                  }[value ?? ""] ?? "Choose employment")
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
          <Label htmlFor="amount">Approx. loan amount (₹)</Label>
          <Input
            id="amount"
            inputMode="numeric"
            value={form.amount}
            onChange={(e) => update("amount", e.target.value)}
            className="h-11"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="tenure">Preferred tenure (months)</Label>
          <Input
            id="tenure"
            inputMode="numeric"
            value={form.tenure}
            onChange={(e) => update("tenure", e.target.value)}
            className="h-11"
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="notes">Anything else? (optional)</Label>
          <Textarea
            id="notes"
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="Dealer name, vehicle model, timeline…"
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
            Sending…
          </>
        ) : (
          "Get my loan quote"
        )}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        No hard credit pull for this first quote. We call before sharing your details with lenders.
      </p>
    </form>
  );
}
