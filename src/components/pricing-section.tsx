"use client";

import React from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { useLanguage } from "@/components/providers";
import { buttonVariants } from "@/components/ui/button";
import {
  pricingComparisonFeatures,
  pricingTiers,
  type PricingTierId,
} from "@/config/site";
import { cn } from "@/lib/utils";

export function PricingCards() {
  const { t } = useLanguage();

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {t.pricing.tiers.map((tier, idx) => {
        const meta = pricingTiers[idx];
        return (
          <div
            key={tier.id}
            className={cn(
              "flex flex-col justify-between rounded-2xl border bg-card p-8",
              meta?.highlighted
                ? "border-primary shadow-lg ring-1 ring-primary/30"
                : "border-border"
            )}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-foreground">
                  {tier.name}
                </h3>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {tier.badge}
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-3xl font-bold tracking-tight text-foreground">
                  {tier.priceLabel}
                </span>
                <span className="text-sm text-muted-foreground">
                  / {t.pricing.perMonth}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{tier.desc}</p>
              <ul className="mt-6 space-y-3">
                {tier.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={meta?.ctaHref ?? "/book-a-demo"}
              className={cn(
                buttonVariants({
                  variant: meta?.highlighted ? "primary" : "secondary",
                  size: "md",
                }),
                "mt-8 w-full"
              )}
            >
              {tier.cta}
            </Link>
          </div>
        );
      })}
    </div>
  );
}

export function PricingComparisonTable() {
  const { locale, t } = useLanguage();

  return (
    <div className="mt-16">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t.pricing.comparisonTitle}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          {t.pricing.comparisonSubtitle}
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
        <table className="w-full min-w-[640px] border-collapse text-start text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="px-5 py-4 text-start font-semibold text-foreground">
                {t.pricing.planDetails}
              </th>
              {t.pricing.tiers.map((tier, idx) => {
                const meta = pricingTiers[idx];
                return (
                  <th
                    key={tier.id}
                    className={cn(
                      "px-5 py-4 text-center font-semibold text-foreground",
                      meta?.highlighted && "bg-primary/5 text-primary"
                    )}
                  >
                    <div className="text-base font-bold">{tier.name}</div>
                    <div className="mt-0.5 text-xs font-normal text-muted-foreground">
                      {tier.desc}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            <tr className="bg-muted/20">
              <td className="px-5 py-3.5 font-medium text-foreground">
                {t.pricing.monthlyPrice}
              </td>
              {t.pricing.tiers.map((tier, idx) => {
                const meta = pricingTiers[idx];
                return (
                  <td
                    key={tier.id}
                    className={cn(
                      "px-5 py-3.5 text-center font-bold text-foreground",
                      meta?.highlighted && "bg-primary/5"
                    )}
                  >
                    <div>{tier.priceLabel}</div>
                    <div className="text-xs font-normal text-muted-foreground">
                      {t.pricing.perMonth}
                    </div>
                  </td>
                );
              })}
            </tr>
            <tr>
              <td className="px-5 py-3.5 font-medium text-foreground">
                {t.pricing.usersLimit}
              </td>
              {pricingTiers.map((meta) => (
                <td
                  key={meta.id}
                  className={cn(
                    "px-5 py-3.5 text-center font-semibold text-foreground",
                    meta.highlighted && "bg-primary/5"
                  )}
                >
                  {meta.usersLimit}
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-5 py-3.5 font-medium text-foreground">
                {t.pricing.branchesLimit}
              </td>
              {pricingTiers.map((meta) => (
                <td
                  key={meta.id}
                  className={cn(
                    "px-5 py-3.5 text-center font-semibold text-foreground",
                    meta.highlighted && "bg-primary/5"
                  )}
                >
                  {meta.branchesLimit}
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-5 py-3.5 font-medium text-foreground">
                {t.pricing.modulesIncluded}
              </td>
              {pricingTiers.map((meta) => (
                <td
                  key={meta.id}
                  className={cn(
                    "px-5 py-3.5 text-center font-semibold text-foreground",
                    meta.highlighted && "bg-primary/5"
                  )}
                >
                  {meta.modulesCount}
                </td>
              ))}
            </tr>

            {pricingComparisonFeatures.map((feature) => (
              <tr
                key={feature.key}
                className="transition-colors hover:bg-muted/30"
              >
                <td className="px-5 py-3 text-foreground/90">
                  {locale === "ar" ? feature.ar : feature.en}
                </td>
                {pricingTiers.map((meta) => {
                  const enabled = feature.plans[meta.id as PricingTierId];
                  return (
                    <td
                      key={meta.id}
                      className={cn(
                        "px-5 py-3 text-center",
                        meta.highlighted && "bg-primary/5"
                      )}
                    >
                      {enabled ? (
                        <span
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          aria-label={t.pricing.included}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      ) : (
                        <span
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-muted text-muted-foreground/60"
                          aria-label={t.pricing.notIncluded}
                        >
                          <X className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
