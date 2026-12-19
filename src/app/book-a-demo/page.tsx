"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/components/providers";
import { Button } from "@/components/ui/button";

export default function BookDemoPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company: String(formData.get("company") ?? ""),
      branches: Number(formData.get("branches") ?? 1),
      notes: String(formData.get("notes") ?? ""),
      website: String(formData.get("website") ?? ""),
    };

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);

      if (res.status === 429) {
        setError(t.pages.demo.form.rateLimited);
        return;
      }

      if (!res.ok || !data?.ok) {
        setError(
          (typeof data?.error === "string" && data.error) ||
            t.pages.demo.form.errorFallback
        );
        return;
      }

      form.reset();
      setSubmitted(true);
    } catch {
      setError(t.pages.demo.form.errorFallback);
    } finally {
      setLoading(false);
    }
  }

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
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-border bg-card p-8"
            >
              {/* Honeypot field hidden from real users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="demo-website">Website</label>
                <input
                  id="demo-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="demo-name"
                  className="block text-sm font-medium text-foreground"
                >
                  {t.pages.demo.form.name}
                </label>
                <input
                  id="demo-name"
                  name="name"
                  required
                  type="text"
                  disabled={loading}
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none disabled:opacity-60"
                />
              </div>
              <div>
                <label
                  htmlFor="demo-email"
                  className="block text-sm font-medium text-foreground"
                >
                  {t.pages.demo.form.email}
                </label>
                <input
                  id="demo-email"
                  name="email"
                  required
                  type="email"
                  disabled={loading}
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none disabled:opacity-60"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="demo-company"
                    className="block text-sm font-medium text-foreground"
                  >
                    {t.pages.demo.form.company}
                  </label>
                  <input
                    id="demo-company"
                    name="company"
                    required
                    type="text"
                    disabled={loading}
                    className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none disabled:opacity-60"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-branches"
                    className="block text-sm font-medium text-foreground"
                  >
                    {t.pages.demo.form.branches}
                  </label>
                  <input
                    id="demo-branches"
                    name="branches"
                    type="number"
                    min={1}
                    defaultValue={1}
                    disabled={loading}
                    className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="demo-notes"
                  className="block text-sm font-medium text-foreground"
                >
                  {t.pages.demo.form.notes}
                </label>
                <textarea
                  id="demo-notes"
                  name="notes"
                  rows={4}
                  disabled={loading}
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none disabled:opacity-60"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={loading}
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {loading
                  ? t.pages.demo.form.submitting
                  : t.pages.demo.form.submit}
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
