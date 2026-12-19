"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  CreditCard,
  GraduationCap,
  HelpCircle,
  LifeBuoy,
  LogIn,
  Mail,
  Search,
  Wrench,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/providers";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const cardIcons = [LogIn, Wrench, GraduationCap, CreditCard];

export function SupportContent() {
  const { t, dir } = useLanguage();
  const support = t.pages.support;
  const isRtl = dir === "rtl";
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return support.faqs;
    return support.faqs.filter(
      (item) =>
        item.question.toLowerCase().includes(normalized) ||
        item.answer.toLowerCase().includes(normalized)
    );
  }, [query, support.faqs]);

  return (
    <div className="flex flex-col">
      {/* Help Center Hero with Live FAQ Search */}
      <section className="relative overflow-hidden border-b border-border bg-[#050b18] text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.22),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(29,78,216,0.3),transparent_55%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:40px_40px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-cyan-200 backdrop-blur-sm">
            <LifeBuoy className="h-3.5 w-3.5" aria-hidden="true" />
            {support.badge}
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {support.title}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {support.subtitle}
          </p>

          {/* Search Bar */}
          <div className="mx-auto mt-8 max-w-2xl">
            <div className="relative flex items-center">
              <Search
                className={cn(
                  "pointer-events-none absolute h-5 w-5 text-slate-400",
                  isRtl ? "right-4" : "left-4"
                )}
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpenIndex(0);
                }}
                placeholder={support.searchPlaceholder}
                aria-label={support.searchPlaceholder}
                className={cn(
                  "h-14 w-full rounded-2xl border border-white/15 bg-white/10 text-sm text-white placeholder:text-slate-300 shadow-lg backdrop-blur-md transition-colors focus:border-cyan-400/60 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 sm:text-base",
                  isRtl ? "pr-12 pl-20" : "pl-12 pr-20"
                )}
              />
              {query.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setOpenIndex(0);
                  }}
                  className={cn(
                    "absolute inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/15 hover:text-white",
                    isRtl ? "left-3" : "right-3"
                  )}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  {support.clearSearch}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Support Channel Cards */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">
              {support.cardsEyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {support.cardsTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {support.cards.map((card, index) => {
              const Icon = cardIcons[index] ?? HelpCircle;
              const isExternal =
                card.href.startsWith("http") || card.href.startsWith("mailto:");
              const isLogin = index === 0;

              return (
                <div
                  key={card.title}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <div>
                    <div
                      className={cn(
                        "inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors",
                        isLogin
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                      )}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {card.desc}
                    </p>
                  </div>

                  {isExternal ? (
                    <a
                      href={card.href}
                      className={cn(
                        buttonVariants({
                          variant: isLogin ? "primary" : "secondary",
                          size: "sm",
                        }),
                        "mt-6 w-full justify-center"
                      )}
                    >
                      {card.action}
                      <DirectionalArrow className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={card.href}
                      className={cn(
                        buttonVariants({ variant: "secondary", size: "sm" }),
                        "mt-6 w-full justify-center"
                      )}
                    >
                      {card.action}
                      <DirectionalArrow className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Searchable FAQ Accordion */}
      <section className="border-t border-border bg-muted/30 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">
              {support.faqEyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {support.faqTitle}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              {support.faqSubtitle}
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
                <HelpCircle
                  className="mx-auto h-10 w-10 text-muted-foreground/70"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {support.noResultsTitle}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {support.noResultsDesc}
                </p>
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className={cn(
                    buttonVariants({ variant: "primary", size: "sm" }),
                    "mt-5"
                  )}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.supportEmail}
                </a>
              </div>
            ) : (
              filteredFaqs.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={item.question}
                    className={cn(
                      "overflow-hidden rounded-2xl border bg-card transition-colors",
                      isOpen ? "border-primary/40 shadow-sm" : "border-border"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 px-6 py-5 text-base font-semibold text-foreground transition-colors hover:bg-muted/40",
                        isRtl ? "text-right" : "text-left"
                      )}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-primary transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-border/60 px-6 py-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Direct Support CTA Banner */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-gradient relative overflow-hidden rounded-3xl px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {support.ctaTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-blue-50 sm:text-lg">
                {support.ctaSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                    "border-white bg-white text-[#0b1633] hover:bg-slate-100"
                  )}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {support.ctaEmail}
                </a>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-white/40 text-white hover:bg-white/10"
                  )}
                >
                  {support.ctaContact}
                  <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
