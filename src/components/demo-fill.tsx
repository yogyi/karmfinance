"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionPressable } from "@/components/motion/reveal";
import {
  demoApplicants,
  type DemoApplicantKey,
} from "@/lib/demo-data";

type Props = {
  onPick: (key: DemoApplicantKey) => void;
  hint?: string;
};

export function DemoFillBar({ onPick, hint }: Props) {
  return (
    <div className="rounded-2xl border border-dashed border-forest/25 bg-mist/60 px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
          <Sparkles className="size-3.5" />
          Demo data
        </span>
        <span className="text-xs text-muted-foreground">
          {hint ?? "One click to fill a sample profile — no live bureau call."}
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {(Object.keys(demoApplicants) as DemoApplicantKey[]).map((key) => (
          <MotionPressable key={key}>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 border-forest/20 bg-white text-xs"
              onClick={() => onPick(key)}
            >
              {demoApplicants[key].label}
            </Button>
          </MotionPressable>
        ))}
      </div>
    </div>
  );
}
