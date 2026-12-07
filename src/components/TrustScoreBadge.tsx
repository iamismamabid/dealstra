import React from "react";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrustScoreBadgeProps {
  score: number;
  size?: "sm" | "md";
  className?: string;
}

export function TrustScoreBadge({ score, size = "sm", className }: TrustScoreBadgeProps) {
  return (
    <span
      title={`Dealstra Audited Trust Score: ${score}/100`}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border font-mono font-medium tabular-nums",
        "border-emerald-600/20 bg-emerald-50 text-emerald-700",
        "dark:border-emerald-500/30 dark:bg-emerald-950/60 dark:text-emerald-300",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-3 py-1 text-xs",
        className
      )}
    >
      <ShieldCheck className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      <span>{score}/100</span>
    </span>
  );
}
