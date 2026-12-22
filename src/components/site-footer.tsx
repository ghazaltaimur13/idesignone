"use client";

import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { useLanguage } from "@/components/providers";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <BrandLogo showSubtext subtext={t.brand.by} />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">
              {t.footer.columns.platform}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/solutions" className="hover:text-foreground">
                  {t.nav.solutions}
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-foreground">
                  {t.nav.features}
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-foreground">
                  {t.nav.industries}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-foreground">
                  {t.nav.pricing}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">
              {t.footer.columns.company}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-foreground">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/book-a-demo" className="hover:text-foreground">
                  {t.nav.bookDemo}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">
              {t.footer.columns.resources}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/support" className="hover:text-foreground">
                  {t.nav.support}
                </Link>
              </li>
              <li>
                <a href={siteConfig.loginUrl} className="hover:text-foreground">
                  {t.nav.login}
                </a>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-foreground">
                  {t.pages.privacy.title}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-foreground">
                  {t.pages.terms.title}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {year} {siteConfig.name} · {t.brand.by}. {t.footer.rights}
          </p>
          <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
        </div>
      </div>
    </footer>
  );
}
