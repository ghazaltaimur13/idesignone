"use client";

import React from "react";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/components/providers";

export default function PrivacyPage() {
  const { t } = useLanguage();
  return (
    <div>
      <PageHeader
        title={t.pages.privacy.title}
        subtitle={t.pages.privacy.updated}
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6 lg:px-8">
          {t.pages.privacy.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="text-lg font-semibold text-foreground">
                {sec.heading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
