"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BrandMark } from "@/components/brand";
import { LinkButton } from "@/components/link-button";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/85 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <BrandMark tone="light" />
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-white/10 text-signal"
                    : "text-white/70 hover:bg-white/5 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <a
            href={`tel:${site.phone}`}
            className="inline-flex items-center gap-1.5 text-sm text-white/70 transition hover:text-white"
          >
            <Phone className="size-3.5" />
            {site.phoneDisplay}
          </a>
          <LinkButton href="/apply" className="bg-signal text-signal-foreground hover:bg-signal/90">
            Get loan quote
          </LinkButton>
        </div>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-white/15 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-white/10 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base text-white/85 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <LinkButton href="/apply" onClick={() => setOpen(false)} className="mt-2 bg-signal text-signal-foreground hover:bg-signal/90">
              Get loan quote
            </LinkButton>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
