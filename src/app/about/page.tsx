"use client";

import React from "react";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/components/providers";

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <div>
      <PageHeader
        title={t.pages.about.title}
        subtitle={t.pages.about.subtitle}
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-8">
            <h2 className="text-2xl font-bold text-foreground">
              {t.pages.about.storyTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {t.pages.about.story}
            </p>
          </div>

          <h2 className="mt-12 text-2xl font-bold text-foreground">
            {t.pages.about.valuesTitle}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {t.pages.about.values.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
