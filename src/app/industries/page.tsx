"use client";

import React from "react";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/components/providers";

export default function IndustriesPage() {
  const { t } = useLanguage();
  return (
    <div>
      <PageHeader
        title={t.industries.title}
        subtitle={t.industries.subtitle}
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {t.industries.items.map((ind) => (
              <div
                key={ind.id}
                className="rounded-2xl border border-border bg-card p-8"
              >
                <h2 className="text-xl font-semibold text-foreground">
                  {ind.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {ind.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
