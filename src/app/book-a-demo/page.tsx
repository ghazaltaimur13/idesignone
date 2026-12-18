"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/components/providers";
import { Button } from "@/components/ui/button";

export default function BookDemoPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <PageHeader
        title={t.pages.demo.title}
        subtitle={t.pages.demo.subtitle}
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="rounded-2xl border border-border bg-card p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
              <h2 className="mt-4 text-xl font-bold text-foreground">
                {t.pages.demo.form.successTitle}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {t.pages.demo.form.successDesc}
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
                  {t.pages.demo.form.name}
                </label>
                <input
                  required
                  type="text"
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground">
                  {t.pages.demo.form.email}
                </label>
                <input
                  required
                  type="email"
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-foreground">
                    {t.pages.demo.form.company}
                  </label>
                  <input
                    required
                    type="text"
                    className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground">
                    {t.pages.demo.form.branches}
                  </label>
                  <input
                    type="number"
                    min={1}
                    defaultValue={1}
                    className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground">
                  {t.pages.demo.form.notes}
                </label>
                <textarea
                  rows={4}
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                {t.pages.demo.form.submit}
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
