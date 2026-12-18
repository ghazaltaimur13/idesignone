"use client";

import React from "react";
import { PageHeader } from "@/components/page-header";
import {
  PricingCards,
  PricingComparisonTable,
} from "@/components/pricing-section";
import { useLanguage } from "@/components/providers";

export default function PricingPage() {
  const { t } = useLanguage();
  return (
    <div>
      <PageHeader title={t.pricing.title} subtitle={t.pricing.subtitle} />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PricingCards />
          <PricingComparisonTable />
        </div>
      </section>
    </div>
  );
}
