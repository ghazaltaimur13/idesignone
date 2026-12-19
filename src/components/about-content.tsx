"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import { useLanguage } from "@/components/providers";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const valueIcons = [
  Eye,
  Layers,
  Wrench,
  Sparkles,
  ShieldCheck,
  TrendingUp,
];

const whyIcons = [Building2, Layers, Users, Globe2];

export function AboutContent() {
  const { t, dir } = useLanguage();
  const about = t.pages.about;
  const isRtl = dir === "rtl";
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="flex flex-col">
      {/* Premium Corporate Hero */}
      <section className="relative overflow-hidden border-b border-border bg-[#050b18] text-white">
        <Image
          src="/images/about-hero.jpg"
          alt={about.title}
          fill
          priority
          sizes="100vw"
          className={cn(
            "object-cover object-center",
            isRtl && "scale-x-[-1]"
          )}
        />
        <div
          className={cn(
            "absolute inset-0",
            isRtl
              ? "bg-gradient-to-l from-[#050b18]/95 via-[#050b18]/80 to-[#050b18]/25"
              : "bg-gradient-to-r from-[#050b18]/95 via-[#050b18]/80 to-[#050b18]/25"
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050b18]/85 via-transparent to-[#050b18]/30" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-cyan-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {about.badge}
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {about.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              {about.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/book-a-demo"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "shadow-lg shadow-blue-900/30"
                )}
              >
                {about.primaryCta}
                <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
                )}
              >
                {about.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold tracking-wide text-primary uppercase">
                {about.whoEyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {about.whoTitle}
              </h2>
              <p className="mt-4 text-lg font-medium leading-relaxed text-foreground">
                {about.whoLead}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {about.whoBody}
              </p>

              <ul className="mt-6 space-y-3">
                {about.whoHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-foreground sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">
                    {siteConfig.name} · {siteConfig.parentBrand}
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full bg-muted">
                  <Image
                    src="/screenshots/dashboard-overview.jpg"
                    alt={`${siteConfig.name} ERP & POS dashboard overview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-border bg-muted/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-8 shadow-md transition-all hover:border-primary/40 hover:shadow-lg sm:p-10">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#060d1f] via-[#1d4ed8] to-[#06b6d4]"
                aria-hidden="true"
              />
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Target className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {about.missionTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {about.mission}
              </p>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-accent/30 bg-card p-8 shadow-md transition-all hover:border-accent/50 hover:shadow-lg sm:p-10">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#06b6d4] via-[#1d4ed8] to-[#060d1f]"
                aria-hidden="true"
              />
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 text-primary dark:text-accent">
                <Compass className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {about.visionTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {about.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Core Values */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">
              {about.valuesEyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {about.valuesTitle}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              {about.valuesSubtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {about.values.map((val, index) => {
              const Icon = valueIcons[index] ?? Sparkles;
              return (
                <div
                  key={val.title}
                  className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why iDesignOne */}
      <section className="border-t border-border bg-muted/30 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">
              {about.whyEyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {about.whyTitle}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              {about.whySubtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.whyItems.map((item, index) => {
              const Icon = whyIcons[index] ?? Building2;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Demo / Contact CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-gradient relative overflow-hidden rounded-3xl px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {about.ctaTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-blue-50 sm:text-lg">
                {about.ctaSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/book-a-demo"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                    "border-white bg-white text-[#0b1633] hover:bg-slate-100"
                  )}
                >
                  {about.ctaDemo}
                  <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-white/40 text-white hover:bg-white/10"
                  )}
                >
                  {about.ctaContact}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
