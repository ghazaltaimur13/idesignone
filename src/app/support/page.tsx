"use client";

import React from "react";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/components/providers";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function SupportPage() {
  const { t } = useLanguage();
  return (
    <div>
      <PageHeader
        title={t.pages.support.title}
        subtitle={t.pages.support.subtitle}
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {t.pages.support.cards.map((card) => {
              const isExternal = card.href.startsWith("http");
              return (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6"
                >
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      {card.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {card.desc}
                    </p>
                  </div>
                  {isExternal ? (
                    <a
                      href={card.href}
                      className={cn(
                        buttonVariants({ variant: "primary", size: "sm" }),
                        "mt-6 w-full"
                      )}
                    >
                      {card.action}
                    </a>
                  ) : (
                    <Link
                      href={card.href}
                      className={cn(
                        buttonVariants({ variant: "secondary", size: "sm" }),
                        "mt-6 w-full"
                      )}
                    >
                      {card.action}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
