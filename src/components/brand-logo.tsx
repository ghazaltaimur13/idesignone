import React from "react";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  showSubtext = false,
  subtext = "By iDesign Shopping",
}: {
  className?: string;
  showSubtext?: boolean;
  subtext?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="id1-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0b1633" />
            <stop offset="55%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="10" fill="url(#id1-grad)" />
        <path
          d="M11 12.5C11 11.6716 11.6716 11 12.5 11H15.5C16.3284 11 17 11.6716 17 12.5V23.5C17 24.3284 16.3284 25 15.5 25H12.5C11.6716 25 11 24.3284 11 23.5V12.5Z"
          fill="white"
        />
        <path
          d="M19.5 12.5C19.5 11.6716 20.1716 11 21 11H22.5C24.433 11 26 12.567 26 14.5V21.5C26 23.433 24.433 25 22.5 25H21C20.1716 25 19.5 24.3284 19.5 23.5V12.5Z"
          fill="white"
          fillOpacity="0.88"
        />
        <circle cx="14" cy="8.5" r="1.5" fill="#22d3ee" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="text-lg font-bold tracking-tight text-foreground">
          iDesign<span className="text-brand-gradient">One</span>
        </span>
        {showSubtext && (
          <span className="mt-0.5 text-[10px] font-medium tracking-wide text-muted-foreground">
            {subtext}
          </span>
        )}
      </div>
    </div>
  );
}
