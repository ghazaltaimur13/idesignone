"use client";

import React from "react";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/components/providers";

export default function SolutionsPage() {
  const { t } = useLanguage();
  return (
    <div>
      <PageHeader
        title={t.pages.solutions.title}
        subtitle={t.pages.solutions.subtitle}
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.modules.items.map((mod) => (
              <div
                key={mod.id}
                id={mod.id}
                className="scroll-mt-24 rounded-2xl border border-border bg-card p-6"
              >
                <h2 className="text-lg font-semibold text-foreground">
                  {mod.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {mod.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
