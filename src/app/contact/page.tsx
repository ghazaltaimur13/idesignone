"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/components/providers";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <PageHeader
        title={t.pages.contact.title}
        subtitle={t.pages.contact.subtitle}
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="rounded-2xl border border-border bg-card p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
              <h2 className="mt-4 text-xl font-bold text-foreground">
                {t.pages.contact.form.successTitle}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {t.pages.contact.form.successDesc}
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-5 rounded-2xl border border-border bg-card p-8"
            >
              <div>
                <label className="block text-sm font-medium text-foreground">
                  {t.pages.contact.form.name}
                </label>
                <input
                  required
                  type="text"
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground">
                  {t.pages.contact.form.email}
                </label>
                <input
                  required
                  type="email"
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground">
                  {t.pages.contact.form.subject}
                </label>
                <input
                  required
                  type="text"
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground">
                  {t.pages.contact.form.message}
                </label>
                <textarea
                  required
                  rows={4}
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                {t.pages.contact.form.submit}
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
