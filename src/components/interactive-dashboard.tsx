"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Boxes,
  Landmark,
  LayoutDashboard,
  Maximize2,
  MonitorSmartphone,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/providers";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SubTab = {
  id: string;
  src: string;
  enTitle: string;
  arTitle: string;
  enDesc: string;
  arDesc: string;
  maskType: "company" | "superadmin";
};

type PreviewGroup = {
  id: string;
  enLabel: string;
  arLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  subTabs: SubTab[];
};

const PREVIEW_GROUPS: PreviewGroup[] = [
  {
    id: "dashboard",
    enLabel: "Dashboard",
    arLabel: "لوحة التحكم",
    icon: LayoutDashboard,
    subTabs: [
      {
        id: "company-overview",
        src: "/screenshots/dashboard-overview.jpg",
        enTitle: "Company Overview",
        arTitle: "نظرة عامة على الشركة",
        enDesc:
          "Real-time sales trends, branch performance, collections, and open purchase orders in one executive view.",
        arDesc:
          "اتجاهات المبيعات الفورية وأداء الفروع والتحصيلات وأوامر الشراء المفتوحة في شاشة تنفيذية واحدة.",
        maskType: "company",
      },
      {
        id: "reports-analytics",
        src: "/screenshots/reports-analytics.jpg",
        enTitle: "Reports & Analytics",
        arTitle: "التقارير والتحليلات",
        enDesc:
          "Executive commercial, procurement, inventory, and expense insights across all authorized branches.",
        arDesc:
          "تحليلات تنفيذية للمبيعات والمشتريات والمخزون والمصروفات عبر جميع الفروع المصرح بها.",
        maskType: "company",
      },
    ],
  },
  {
    id: "pos",
    enLabel: "POS",
    arLabel: "نقاط البيع",
    icon: MonitorSmartphone,
    subTabs: [
      {
        id: "pos-register",
        src: "/screenshots/pos-register.jpg",
        enTitle: "Cashier Register & Checkout",
        arTitle: "شاشة الكاشير ونقطة البيع",
        enDesc:
          "Fast barcode/SKU search, branch-aware pricing, walk-in or assigned customers, and instant checkout.",
        arDesc:
          "بحث سريع بالباركود، تسعير حسب الفرع، عملاء نقديون أو مسجلون، وإتمام دفع فوري.",
        maskType: "company",
      },
    ],
  },
  {
    id: "sales-crm",
    enLabel: "Sales & CRM",
    arLabel: "المبيعات والعملاء",
    icon: ShoppingBag,
    subTabs: [
      {
        id: "customers",
        src: "/screenshots/customers.jpg",
        enTitle: "Customers & CRM",
        arTitle: "العملاء وإدارة العلاقات",
        enDesc:
          "Manage client profiles, contact details, credit limits, and branch associations.",
        arDesc:
          "إدارة ملفات العملاء وبيانات الاتصال والحدود الائتمانية وربطهم بالفروع.",
        maskType: "company",
      },
      {
        id: "quotations",
        src: "/screenshots/quotations.jpg",
        enTitle: "Quotations & Estimates",
        arTitle: "عروض الأسعار",
        enDesc:
          "Create, track, and convert official price estimates into invoices with status workflows.",
        arDesc:
          "إنشاء وتتبع عروض الأسعار الرسمية وتحويلها إلى فواتير بسهولة.",
        maskType: "company",
      },
      {
        id: "invoices",
        src: "/screenshots/invoices.jpg",
        enTitle: "Invoices & Billing",
        arTitle: "الفواتير والتحصيل",
        enDesc:
          "Manage customer tax invoices, payment statuses, balances due, and multi-branch billing.",
        arDesc:
          "إدارة الفواتير الضريبية للعملاء وحالات الدفع والأرصدة المستحقة عبر الفروع.",
        maskType: "company",
      },
    ],
  },
  {
    id: "inventory",
    enLabel: "Inventory",
    arLabel: "المخزون",
    icon: Boxes,
    subTabs: [
      {
        id: "products",
        src: "/screenshots/products.jpg",
        enTitle: "Product Catalog",
        arTitle: "كتالوج المنتجات",
        enDesc:
          "Organize products, variants, categories, SKUs, and stock levels with import/export tools.",
        arDesc:
          "تنظيم المنتجات والمتغيرات والفئات وأكواد SKU ومستويات المخزون مع أدوات الاستيراد والتصدير.",
        maskType: "company",
      },
      {
        id: "stock-overview",
        src: "/screenshots/stock-overview.jpg",
        enTitle: "Stock Overview",
        arTitle: "نظرة عامة على المخزون",
        enDesc:
          "Monitor on-hand quantities, available stock, reorder levels, and total valuation per branch.",
        arDesc:
          "متابعة الكميات المتوفرة والمحجوزة وحدود إعادة الطلب وإجمالي قيمة المخزون لكل فرع.",
        maskType: "company",
      },
    ],
  },
  {
    id: "purchasing",
    enLabel: "Purchasing",
    arLabel: "المشتريات",
    icon: Truck,
    subTabs: [
      {
        id: "purchase-orders",
        src: "/screenshots/purchase-orders.jpg",
        enTitle: "Purchase Orders",
        arTitle: "أوامر الشراء",
        enDesc:
          "Plan procurement, track draft/submitted/received orders, and receive goods into branches.",
        arDesc:
          "تخطيط المشتريات وتتبع أوامر الشراء واستلام البضائع في الفروع والمستودعات.",
        maskType: "company",
      },
      {
        id: "suppliers",
        src: "/screenshots/suppliers.jpg",
        enTitle: "Suppliers & Vendors",
        arTitle: "الموردون",
        enDesc:
          "Maintain vendor codes, tax/TRN numbers, contact info, and direct supplier ledgers.",
        arDesc:
          "إدارة بيانات الموردين والأرقام الضريبية ووسائل التواصل وكشوف الحسابات.",
        maskType: "company",
      },
    ],
  },
  {
    id: "finance",
    enLabel: "Finance",
    arLabel: "المالية",
    icon: Landmark,
    subTabs: [
      {
        id: "supplier-bills",
        src: "/screenshots/supplier-bills.jpg",
        enTitle: "Supplier Bills & Payables",
        arTitle: "فواتير الموردين",
        enDesc:
          "Track posted payables, settled payments, outstanding balances, and due dates.",
        arDesc:
          "متابعة فواتير الموردين والمدفوعات المسددة والأرصدة المستحقة وتواريخ الاستحقاق.",
        maskType: "company",
      },
      {
        id: "expenses",
        src: "/screenshots/expenses.jpg",
        enTitle: "Expenses Management",
        arTitle: "إدارة المصروفات",
        enDesc:
          "Submit, approve, and categorize branch operating expenses with full audit trails.",
        arDesc:
          "تسجيل واعتماد وتصنيف مصروفات التشغيل لكل فرع مع سجل تدقيق كامل.",
        maskType: "company",
      },
    ],
  },
  {
    id: "business-management",
    enLabel: "Business Management",
    arLabel: "إدارة الأعمال",
    icon: ShieldCheck,
    subTabs: [
      {
        id: "roles-permissions",
        src: "/screenshots/roles-permissions.jpg",
        enTitle: "Roles & Permissions",
        arTitle: "الأدوار والصلاحيات",
        enDesc:
          "Granular role-based access control across company settings, POS, inventory, and accounting.",
        arDesc:
          "تحكم دقيق في الصلاحيات حسب الدور عبر إعدادات الشركة ونقاط البيع والمخزون والمحاسبة.",
        maskType: "company",
      },
      {
        id: "plans",
        src: "/screenshots/plans.jpg",
        enTitle: "Subscription Plans",
        arTitle: "خطط الاشتراك",
        enDesc:
          "Compare Basic, Business, and Pro plan limits, branch quotas, and 39 module entitlements.",
        arDesc:
          "مقارنة حدود باقات الأساسية والأعمال والاحترافية وعدد الفروع والـ 39 وحدة.",
        maskType: "superadmin",
      },
    ],
  },
];

function EmailMask({ maskType }: { maskType: "company" | "superadmin" }) {
  if (maskType === "superadmin") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[3.2%] top-[36.3%] h-[1.8%] w-[9.6%] rounded bg-[#0c1424]/90 backdrop-blur-md"
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[4.1%] top-[1.7%] h-[2.5%] w-[12.2%] rounded bg-[#0c1424]/90 backdrop-blur-md"
    />
  );
}

export function InteractiveDashboard() {
  const { locale, t } = useLanguage();
  const [groupIndex, setGroupIndex] = useState(0);
  const [subTabIndex, setSubTabIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeGroup = PREVIEW_GROUPS[groupIndex] ?? PREVIEW_GROUPS[0];
  const activeSubTab =
    activeGroup.subTabs[subTabIndex] ?? activeGroup.subTabs[0];

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  const handleGroupChange = (idx: number) => {
    setGroupIndex(idx);
    setSubTabIndex(0);
  };

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.dashboard.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            {t.dashboard.subtitle}
          </p>
        </div>

        {/* Primary Group Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {PREVIEW_GROUPS.map((group, idx) => {
            const Icon = group.icon;
            const isActive = idx === groupIndex;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => handleGroupChange(idx)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{locale === "ar" ? group.arLabel : group.enLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Sub-tabs */}
        {activeGroup.subTabs.length > 1 && (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {activeGroup.subTabs.map((sub, idx) => {
              const isSubActive = idx === subTabIndex;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSubTabIndex(idx)}
                  className={cn(
                    "rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                    isSubActive
                      ? "bg-primary/15 text-primary ring-1 ring-primary/30"
                      : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {locale === "ar" ? sub.arTitle : sub.enTitle}
                </button>
              );
            })}
          </div>
        )}

        {/* Responsive Browser Frame */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
          <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ms-3 hidden rounded-md bg-background/80 px-3 py-1 font-mono text-xs text-muted-foreground sm:inline-block">
                pos.idesignone.com
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              aria-label={locale === "ar" ? "عرض بملء الشاشة" : "View fullscreen"}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {locale === "ar" ? "ملء الشاشة" : "Fullscreen"}
              </span>
            </button>
          </div>

          <div className="relative bg-[#070d19]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSubTab.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="relative mx-auto w-full"
              >
                <div className="relative w-full overflow-hidden">
                  <Image
                    src={activeSubTab.src}
                    alt={
                      locale === "ar"
                        ? activeSubTab.arTitle
                        : activeSubTab.enTitle
                    }
                    width={1920}
                    height={1080}
                    loading={
                      groupIndex === 0 && subTabIndex === 0 ? "eager" : "lazy"
                    }
                    priority={groupIndex === 0 && subTabIndex === 0}
                    className="h-auto w-full object-contain"
                    sizes="(max-width: 1280px) 100vw, 1280px"
                  />
                  <EmailMask maskType={activeSubTab.maskType} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Concise Description + CTAs */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-border bg-card px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-bold text-foreground sm:text-lg">
                {locale === "ar" ? activeSubTab.arTitle : activeSubTab.enTitle}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {locale === "ar" ? activeSubTab.arDesc : activeSubTab.enDesc}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href="/book-a-demo"
                className={buttonVariants({ variant: "primary", size: "sm" })}
              >
                {t.nav.bookDemo}
              </Link>
              <Link
                href="/pricing"
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                {t.nav.pricing}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={
            locale === "ar" ? activeSubTab.arTitle : activeSubTab.enTitle
          }
        >
          <div className="relative max-h-[92vh] w-full max-w-7xl overflow-auto rounded-2xl border border-white/15 bg-[#070d19] shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0b1320]/95 px-4 py-3 backdrop-blur">
              <span className="text-sm font-semibold text-white">
                {locale === "ar" ? activeSubTab.arTitle : activeSubTab.enTitle}
              </span>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                aria-label={locale === "ar" ? "إغلاق" : "Close"}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative w-full">
              <Image
                src={activeSubTab.src}
                alt={
                  locale === "ar" ? activeSubTab.arTitle : activeSubTab.enTitle
                }
                width={1920}
                height={1080}
                className="h-auto w-full object-contain"
                sizes="100vw"
              />
              <EmailMask maskType={activeSubTab.maskType} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
