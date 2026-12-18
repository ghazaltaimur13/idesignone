"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Building2,
  ChevronDown,
  Landmark,
  MonitorSmartphone,
  Receipt,
  ShoppingBag,
  Store,
  TrendingUp,
  Users,
  UtensilsCrossed,
  Warehouse,
  Briefcase,
} from "lucide-react";
import { useLanguage } from "@/components/providers";
import { InteractiveDashboard } from "@/components/interactive-dashboard";
import { buttonVariants } from "@/components/ui/button";
import { PricingCards } from "@/components/pricing-section";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const moduleIconMap: Record<string, React.ReactNode> = {
  pos: <MonitorSmartphone className="h-5 w-5 text-primary" />,
  sales: <TrendingUp className="h-5 w-5 text-primary" />,
  purchasing: <ShoppingBag className="h-5 w-5 text-primary" />,
  inventory: <Boxes className="h-5 w-5 text-primary" />,
  crm: <Users className="h-5 w-5 text-primary" />,
  finance: <Landmark className="h-5 w-5 text-primary" />,
  accounting: <Receipt className="h-5 w-5 text-primary" />,
  reporting: <BarChart3 className="h-5 w-5 text-primary" />,
  branches: <Building2 className="h-5 w-5 text-primary" />,
};

const industryIconMap: Record<string, React.ReactNode> = {
  retail: <Store className="h-6 w-6 text-primary" />,
  wholesale: <Warehouse className="h-6 w-6 text-primary" />,
  fnb: <UtensilsCrossed className="h-6 w-6 text-primary" />,
  services: <Briefcase className="h-6 w-6 text-primary" />,
};

export function HomeContent() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60 py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl"
        >
          <div className="mx-auto h-[360px] w-[720px] rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-400/20 to-navy-900/10 opacity-70" />
        </div>

        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary">
              {t.hero.badge}
            </span>
            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              {t.hero.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.hero.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-a-demo"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                {t.hero.primaryCta}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/solutions"
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                {t.hero.secondaryCta}
              </Link>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              <a
                href={siteConfig.loginUrl}
                className="font-medium text-primary hover:underline"
              >
                {t.hero.loginNote} →
              </a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Dashboard Preview */}
      <InteractiveDashboard />

      {/* Business Modules */}
      <section className="border-t border-border bg-muted/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t.modules.title}
            </h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">
              {t.modules.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.modules.items.map((mod) => (
              <div
                key={mod.id}
                className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  {moduleIconMap[mod.id]}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {mod.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {mod.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {t.industries.title}
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                {t.industries.subtitle}
              </p>
            </div>
            <Link
              href="/industries"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              {t.industries.cta}
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.industries.items.map((ind) => (
              <div
                key={ind.id}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  {industryIconMap[ind.id]}
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {ind.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="border-t border-border bg-muted/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t.pricing.title}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              {t.pricing.subtitle}
            </p>
          </div>

          <div className="mt-12">
            <PricingCards />
            <div className="mt-8 text-center">
              <Link
                href="/pricing"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                {t.pricing.viewFull}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t.faq.title}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              {t.faq.subtitle}
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-border bg-card"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-start text-sm font-semibold text-foreground sm:text-base cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-brand-gradient px-6 py-14 text-center text-white shadow-xl sm:px-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {t.ctaBanner.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-white/85">
              {t.ctaBanner.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/book-a-demo"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-7 text-sm font-semibold text-slate-900 transition hover:bg-white/90"
              >
                {t.ctaBanner.primary}
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-white/30 bg-white/10 px-7 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                {t.ctaBanner.secondary}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
