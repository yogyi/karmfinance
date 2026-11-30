"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { BrandMark } from "@/components/brand";
import { LinkButton } from "@/components/link-button";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  useEffect(() => {
    setReady(true);
  }, []);

  useMotionValueEvent(scrollY, "change", (current) => {
    if (!ready || reduce || open) {
      setHidden(false);
      return;
    }
    const previous = scrollY.getPrevious() ?? 0;
    const diff = current - previous;
    if (current < 48) {
      setHidden(false);
      return;
    }
    if (diff > 6) setHidden(true);
    else if (diff < -6) setHidden(false);
  });

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-white/10 bg-ink/85 text-white backdrop-blur-xl"
      initial={false}
      animate={ready && hidden ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <BrandMark tone="light" />
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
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
          <LinkButton
            href="/apply"
            className="bg-signal text-signal-foreground hover:bg-signal/90"
          >
            Apply now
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
      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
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
              <LinkButton
                href="/apply"
                onClick={() => setOpen(false)}
                className="mt-2 bg-signal text-signal-foreground hover:bg-signal/90"
              >
                Apply now
              </LinkButton>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
