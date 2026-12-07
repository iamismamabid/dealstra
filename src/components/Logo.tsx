import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-border-hairline bg-ink text-canvas shadow-xs transition-transform duration-200 group-hover:scale-[1.03]">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-current"
        >
          <path
            d="M4 5.5C4 4.67157 4.67157 4 5.5 4H12.5C16.9183 4 20.5 7.58172 20.5 12C20.5 16.4183 16.9183 20 12.5 20H5.5C4.67157 20 4 19.3284 4 18.5V5.5Z"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path
            d="M9 9H12.2C13.8569 9 15.2 10.3431 15.2 12C15.2 13.6569 13.8569 15 12.2 15H9V9Z"
            fill="#10B981"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="flex items-baseline gap-1.5">
          <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
            Dealstra
          </span>
          <span className="hidden rounded border border-border-hairline px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted sm:inline-block">
            Vault
          </span>
        </span>
      )}
    </span>
  );
}
