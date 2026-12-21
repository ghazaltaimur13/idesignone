import React from "react";
import Image from "next/image";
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
      <Image
        src="/images/logo-mark.png"
        alt="iDesignOne"
        width={36}
        height={36}
        priority
        className="h-9 w-9 shrink-0 rounded-lg bg-white object-contain p-0.5 ring-1 ring-border/60"
      />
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
