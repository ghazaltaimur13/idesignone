"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  ChevronDown,
  Globe,
  Menu,
  Moon,
  Sun,
  X,
  ArrowRight,
  MonitorSmartphone,
  TrendingUp,
  ShoppingBag,
  Boxes,
  Users,
  Landmark,
  BarChart3,
  Building2,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useLanguage } from "@/components/providers";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const moduleIcons: Record<string, React.ReactNode> = {
  pos: <MonitorSmartphone className="h-4 w-4 text-primary" />,
  sales: <TrendingUp className="h-4 w-4 text-primary" />,
  purchasing: <ShoppingBag className="h-4 w-4 text-primary" />,
  inventory: <Boxes className="h-4 w-4 text-primary" />,
  crm: <Users className="h-4 w-4 text-primary" />,
  finance: <Landmark className="h-4 w-4 text-primary" />,
  reporting: <BarChart3 className="h-4 w-4 text-primary" />,
  branches: <Building2 className="h-4 w-4 text-primary" />,
};

export function SiteHeader() {
  const { t, locale, toggleLocale } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.features, href: "/features" },
    { label: t.nav.industries, href: "/industries" },
    { label: t.nav.pricing, href: "/pricing" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.support, href: "/support" },
    { label: t.nav.contact, href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" aria-label={siteConfig.name}>
          <BrandLogo showSubtext subtext={t.brand.by} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
              aria-expanded={megaOpen}
            >
              {t.nav.solutions}
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  megaOpen && "rotate-180"
                )}
              />
            </button>

            {megaOpen && (
              <div className="absolute start-0 top-full pt-2 w-[680px]">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-xl">
                  <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {t.nav.megaMenu.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.nav.megaMenu.subtitle}
                      </p>
                    </div>
                    <Link
                      href="/solutions"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    >
                      {t.nav.megaMenu.viewAll}
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {t.nav.megaMenu.items.map((item) => (
                      <Link
                        key={item.key}
                        href={item.href}
                        onClick={() => setMegaOpen(false)}
                        className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-muted"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          {moduleIcons[item.key]}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {item.title}
                          </p>
                          <p className="text-xs text-muted-foreground line-clamp-1">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs font-semibold text-foreground hover:bg-muted cursor-pointer"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5" />
            {locale === "en" ? "العربية" : "EN"}
          </button>

          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground hover:bg-muted cursor-pointer"
            aria-label="Toggle theme"
          >
            <Sun className="h-4 w-4 hidden dark:block" />
            <Moon className="h-4 w-4 block dark:hidden" />
          </button>

          <a
            href={siteConfig.loginUrl}
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            {t.nav.login}
          </a>

          <Link
            href="/book-a-demo"
            className={buttonVariants({ variant: "primary", size: "sm" })}
          >
            {t.nav.bookDemo}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-border px-2.5 text-xs font-semibold text-foreground cursor-pointer"
            aria-label="Toggle language"
          >
            {locale === "en" ? "AR" : "EN"}
          </button>
          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground cursor-pointer"
            aria-label="Toggle theme"
          >
            <Sun className="h-4 w-4 hidden dark:block" />
            <Moon className="h-4 w-4 block dark:hidden" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            <Link
              href="/solutions"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted"
            >
              {t.nav.solutions}
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4">
            <a
              href={siteConfig.loginUrl}
              className={buttonVariants({ variant: "secondary", size: "md" })}
            >
              {t.nav.login}
            </a>
            <Link
              href="/book-a-demo"
              onClick={() => setMobileOpen(false)}
              className={buttonVariants({ variant: "primary", size: "md" })}
            >
              {t.nav.bookDemo}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
