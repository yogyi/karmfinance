import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 tracking-tight",
        className,
      )}
      aria-label="KARM Finance home"
    >
      <span
        className={cn(
          "relative grid size-9 place-items-center rounded-xl border text-[11px] font-bold tracking-[0.12em]",
          light
            ? "border-white/25 bg-white/10 text-signal"
            : "border-forest/20 bg-ink text-signal",
        )}
      >
        KF
        <span
          className={cn(
            "absolute -right-0.5 -top-0.5 size-2 rounded-full bg-signal",
            "animate-soft-pulse",
          )}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[1.05rem] font-semibold",
            light ? "text-white" : "text-ink",
          )}
        >
          KARM Finance
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-medium uppercase tracking-[0.18em]",
            light ? "text-white/55" : "text-muted-foreground",
          )}
        >
          Financing engine
        </span>
      </span>
    </Link>
  );
}
