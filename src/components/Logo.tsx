import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className, showWordmark = true, size = "md" }: LogoProps) {
  const starSizeClass =
    size === "sm" ? "h-6 w-6" : size === "lg" ? "h-9 w-9" : "h-7 w-7";
  const wordmarkSizeClass =
    size === "sm" ? "h-4 w-auto" : size === "lg" ? "h-6 w-auto" : "h-[19px] w-auto";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {/* Chiseled 8-Facet Beveled Compass Star Monogram */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className={cn(
          starSizeClass,
          "shrink-0 transition-transform duration-300 group-hover:rotate-12"
        )}
      >
        {/* Cardinal Star: 8 Chiseled Bevel Facets */}
        <path
          d="M 22 2 L 22 22 L 17.2 17.2 Z"
          className="fill-[#3B1E75] dark:fill-[#F6F9F2]"
        />
        <path
          d="M 22 2 L 26.8 17.2 L 22 22 Z"
          className="fill-[#1E0D3D] dark:fill-[#B6C6BA]"
        />
        <path
          d="M 42 22 L 26.8 17.2 L 22 22 Z"
          className="fill-[#2B1459] dark:fill-[#E3EBE3]"
        />
        <path
          d="M 42 22 L 22 22 L 26.8 26.8 Z"
          className="fill-[#130729] dark:fill-[#7D9185]"
        />
        <path
          d="M 22 42 L 17.2 26.8 L 22 22 Z"
          className="fill-[#2B1459] dark:fill-[#DCE5DC]"
        />
        <path
          d="M 22 42 L 22 22 L 26.8 26.8 Z"
          className="fill-[#130729] dark:fill-[#72867A]"
        />
        <path
          d="M 2 22 L 22 22 L 17.2 17.2 Z"
          className="fill-[#3B1E75] dark:fill-[#F2F6EE]"
        />
        <path
          d="M 2 22 L 17.2 26.8 L 22 22 Z"
          className="fill-[#1E0D3D] dark:fill-[#9BB0A3]"
        />

        {/* 4 Detached Beveled Diagonal Spikes */}
        <path
          d="M 36.5 7.5 L 28.0 16.0 L 27.1 15.1 Z"
          className="fill-[#3B1E75] dark:fill-[#EFF4EC]"
        />
        <path
          d="M 36.5 7.5 L 28.9 16.9 L 28.0 16.0 Z"
          className="fill-[#130729] dark:fill-[#8EA296]"
        />
        <path
          d="M 36.5 36.5 L 28.0 28.0 L 28.9 27.1 Z"
          className="fill-[#2B1459] dark:fill-[#D5DFD6]"
        />
        <path
          d="M 36.5 36.5 L 27.1 28.9 L 28.0 28.0 Z"
          className="fill-[#130729] dark:fill-[#768A7E]"
        />
        <path
          d="M 7.5 36.5 L 16.0 28.0 L 15.1 27.1 Z"
          className="fill-[#2B1459] dark:fill-[#E5EDE4]"
        />
        <path
          d="M 7.5 36.5 L 16.9 28.9 L 16.0 28.0 Z"
          className="fill-[#130729] dark:fill-[#8A9E92]"
        />
        <path
          d="M 7.5 7.5 L 16.0 16.0 L 16.9 15.1 Z"
          className="fill-[#3B1E75] dark:fill-[#F4F8F0]"
        />
        <path
          d="M 7.5 7.5 L 15.1 16.9 L 16.0 16.0 Z"
          className="fill-[#1E0D3D] dark:fill-[#93A89B]"
        />
      </svg>

      {showWordmark && (
        <span className="inline-flex items-center gap-2">
          {/* Exact Custom Vector Stencil Typography: DEALSTRA */}
          <svg
            viewBox="0 0 294 42"
            fill="none"
            role="img"
            aria-label="Dealstra"
            className={cn(
              wordmarkSizeClass,
              "text-[#1E0D3D] dark:text-[#ECEFE3]"
            )}
          >
            {/* D — Full-height left stem + detached curved bowl */}
            <path d="M 0 2 H 5.6 V 40 H 0 Z" fill="currentColor" />
            <path
              d="M 8.8 2 H 12 A 19 19 0 0 1 12 40 H 8.8 V 34.4 H 12 A 13.4 13.4 0 0 0 12 7.6 H 8.8 Z"
              fill="currentColor"
            />

            {/* E — All 3 horizontal bars aligned flush-left */}
            <path d="M 38 2 H 68 V 7.6 H 38 Z" fill="currentColor" />
            <path d="M 38 18.2 H 68 V 23.8 H 38 Z" fill="currentColor" />
            <path d="M 38 34.4 H 68 V 40 H 38 Z" fill="currentColor" />

            {/* A — Continuous outer chevron legs + detached centered crossbar */}
            <path
              d="M 88.2 2 H 93.8 L 109 40 H 103 L 91 10 L 79 40 H 73 Z"
              fill="currentColor"
            />
            <path d="M 87.5 25.4 H 94.5 L 96.6 30.8 H 85.4 Z" fill="currentColor" />

            {/* L — Vertical stem + detached horizontal base bar */}
            <path d="M 115 2 H 120.6 V 31.2 H 115 Z" fill="currentColor" />
            <path d="M 115 34.4 H 141 V 40 H 115 Z" fill="currentColor" />

            {/* S — Split-stencil S */}
            <path
              d="M 176 2 H 158 C 150.5 2 147 6.2 147 12.2 C 147 17.8 150.5 20.6 157.5 22 L 164.5 23.4 L 166 18 L 158.5 16.5 C 154.2 15.6 152.6 14.3 152.6 12 C 152.6 9.3 154.6 7.6 158.5 7.6 H 176 Z"
              fill="currentColor"
            />
            <path
              d="M 169.5 19.2 L 168 24.6 C 171.2 25.5 172.4 27.1 172.4 29.8 C 172.4 32.7 170.3 34.4 166.5 34.4 H 148 V 40 H 167 C 174.5 40 178 35.6 178 29.6 C 178 24.1 174.8 20.7 169.5 19.2 Z"
              fill="currentColor"
            />

            {/* T — Top crossbar + detached vertical stem */}
            <path d="M 183 2 H 215 V 7.6 H 183 Z" fill="currentColor" />
            <path d="M 196.2 10.8 H 201.8 V 40 H 196.2 Z" fill="currentColor" />

            {/* R — Full-height left stem + detached upper bowl + detached diagonal leg */}
            <path d="M 221 2 H 226.6 V 40 H 221 Z" fill="currentColor" />
            <path
              d="M 229.8 2 H 239 A 11 11 0 0 1 239 24 H 229.8 V 18.4 H 239 A 5.4 5.4 0 0 0 239 7.6 H 229.8 Z"
              fill="currentColor"
            />
            <path d="M 237.5 26.8 H 243.8 L 251.5 40 H 245 Z" fill="currentColor" />

            {/* A — Continuous outer chevron legs + detached centered crossbar */}
            <path
              d="M 272.2 2 H 277.8 L 293 40 H 287 L 275 10 L 263 40 H 257 Z"
              fill="currentColor"
            />
            <path d="M 271.5 25.4 H 278.5 L 280.6 30.8 H 269.4 Z" fill="currentColor" />
          </svg>

          <span className="hidden rounded border border-border-hairline px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-ink-muted sm:inline-block">
            Vault
          </span>
        </span>
      )}
    </span>
  );
}
