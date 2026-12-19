"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  Landmark,
  LayoutDashboard,
  Maximize2,
  MonitorSmartphone,
  ShieldCheck,
  Truck,
  Users,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/components/providers";
import { buttonVariants } from "@/components/ui/button";
import { pricingTiers, type PricingTierId } from "@/config/site";
import { cn } from "@/lib/utils";

type ModuleScreenshot = {
  src: string;
  enTitle: string;
  arTitle: string;
  maskType: "company" | "superadmin";
};

type ErpModule = {
  id: string;
  enLabel: string;
  arLabel: string;
  enTitle: string;
  arTitle: string;
  enDesc: string;
  arDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  plans: Record<PricingTierId, boolean>;
  enPlanNote?: string;
  arPlanNote?: string;
  enCapabilities: string[];
  arCapabilities: string[];
  screenshots: ModuleScreenshot[];
};

const ERP_MODULES: ErpModule[] = [
  {
    id: "dashboard",
    enLabel: "Dashboard",
    arLabel: "لوحة التحكم",
    enTitle: "Executive Dashboard",
    arTitle: "لوحة التحكم التنفيذية",
    enDesc:
      "Monitor sales trends, branch performance, collections, and open purchase orders in real time from a single command center.",
    arDesc:
      "راقب اتجاهات المبيعات وأداء الفروع والتحصيلات وأوامر الشراء المفتوحة لحظياً من مركز قيادة واحد.",
    icon: LayoutDashboard,
    plans: { basic: true, business: true, pro: true },
    enCapabilities: [
      "Real-time revenue, collection, and sales KPI cards",
      "Branch-level performance comparisons and filters",
      "Open purchase orders and pending workflow alerts",
      "Quick actions for POS, invoices, and stock checks",
    ],
    arCapabilities: [
      "مؤشرات أداء فورية للإيرادات والتحصيلات والمبيعات",
      "مقارنة أداء الفروع مع فلاتر مرنة",
      "تنبيهات أوامر الشراء المفتوحة والعمليات المعلقة",
      "إجراءات سريعة لنقطة البيع والفواتير والمخزون",
    ],
    screenshots: [
      {
        src: "/screenshots/dashboard-overview.jpg",
        enTitle: "Company Overview Dashboard",
        arTitle: "نظرة عامة على الشركة",
        maskType: "company",
      },
    ],
  },
  {
    id: "pos",
    enLabel: "POS",
    arLabel: "نقاط البيع",
    enTitle: "Point of Sale (POS)",
    arTitle: "نقاط البيع (POS)",
    enDesc:
      "High-speed checkout built for retail and wholesale counters with barcode lookup, branch pricing, and instant sales history.",
    arDesc:
      "شاشة كاشير سريعة مصممة لمتاجر التجزئة والجملة مع البحث بالباركود والتسعير حسب الفرع وسجل المبيعات الفوري.",
    icon: MonitorSmartphone,
    plans: { basic: true, business: true, pro: true },
    enCapabilities: [
      "Fast barcode, SKU, and product name search",
      "Walk-in or assigned customer checkout workflows",
      "Branch-aware pricing, taxes, and discounts",
      "Instant receipt generation and complete sales history",
    ],
    arCapabilities: [
      "بحث سريع بالباركود أو رمز SKU أو اسم المنتج",
      "دعم العملاء النقديين أو العملاء المسجلين",
      "تسعير وضرائب وخصومات مخصصة لكل فرع",
      "إصدار إيصالات فوري وسجل مبيعات متكامل",
    ],
    screenshots: [
      {
        src: "/screenshots/pos-register.jpg",
        enTitle: "Cashier Register & Checkout",
        arTitle: "شاشة الكاشير ونقطة البيع",
        maskType: "company",
      },
    ],
  },
  {
    id: "customers",
    enLabel: "Customers",
    arLabel: "العملاء",
    enTitle: "Customers & CRM",
    arTitle: "العملاء وإدارة العلاقات",
    enDesc:
      "Centralize client profiles, contact records, credit limits, and branch associations across your entire sales team.",
    arDesc:
      "وحّد ملفات العملاء وبيانات الاتصال والحدود الائتمانية وربطهم بالفروع عبر فريق المبيعات بالكامل.",
    icon: Users,
    plans: { basic: true, business: true, pro: true },
    enCapabilities: [
      "Complete customer directory with contact and tax details",
      "Credit limit tracking and balance visibility",
      "Branch-scoped customer assignments",
      "Direct history link to quotations and invoices",
    ],
    arCapabilities: [
      "دليل عملاء شامل مع بيانات الاتصال والرقم الضريبي",
      "متابعة الحدود الائتمانية والأرصدة المستحقة",
      "ربط العملاء بالفروع المصرح بها",
      "سجل مباشر لعروض الأسعار والفواتير المرتبطة",
    ],
    screenshots: [
      {
        src: "/screenshots/customers.jpg",
        enTitle: "Customers & CRM Directory",
        arTitle: "دليل العملاء وإدارة العلاقات",
        maskType: "company",
      },
    ],
  },
  {
    id: "sales-invoicing",
    enLabel: "Quotations & Invoices",
    arLabel: "العروض والفواتير",
    enTitle: "Quotations, Invoices & Delivery Notes",
    arTitle: "عروض الأسعار والفواتير وإشعارات التسليم",
    enDesc:
      "Manage the full order-to-cash cycle from official price estimates to tax invoices, payment statuses, and delivery notes.",
    arDesc:
      "أدر دورة المبيعات الكاملة من عروض الأسعار الرسمية إلى الفواتير الضريبية وحالات الدفع وإشعارات التسليم.",
    icon: FileText,
    plans: { basic: true, business: true, pro: true },
    enCapabilities: [
      "Create and track quotations with approval statuses",
      "One-click conversion from quotation to invoice",
      "Tax-compliant invoicing with partial/full payments",
      "Delivery notes linked directly to sales orders",
    ],
    arCapabilities: [
      "إنشاء وتتبع عروض الأسعار مع حالات الاعتماد",
      "تحويل عروض الأسعار إلى فواتير بنقرة واحدة",
      "فواتير ضريبية مع دعم الدفع الجزئي والكلي",
      "إشعارات تسليم مرتبطة مباشرة بطلبات المبيعات",
    ],
    screenshots: [
      {
        src: "/screenshots/quotations.jpg",
        enTitle: "Quotations & Estimates",
        arTitle: "عروض الأسعار",
        maskType: "company",
      },
      {
        src: "/screenshots/invoices.jpg",
        enTitle: "Invoices & Billing",
        arTitle: "الفواتير والتحصيل",
        maskType: "company",
      },
    ],
  },
  {
    id: "inventory",
    enLabel: "Inventory",
    arLabel: "المخزون",
    enTitle: "Products & Inventory Management",
    arTitle: "إدارة المنتجات والمخزون",
    enDesc:
      "Organize catalogs, categories, units, and services, and monitor live stock levels, transfers, and low-stock alerts per branch.",
    arDesc:
      "نظّم الكتالوج والفئات والوحدات والخدمات وتابع مستويات المخزون والتحويلات وتنبيهات النفاد لكل فرع.",
    icon: Boxes,
    plans: { basic: true, business: true, pro: true },
    enPlanNote:
      "Catalog (Products, Categories, Units, Services) in all plans. Stock, Movements, Transfers & Low Stock in Business & Pro.",
    arPlanNote:
      "الكتالوج (المنتجات والفئات والوحدات والخدمات) في جميع الباقات. المخزون والحركات والتحويلات والتنبيهات في الأعمال والاحترافية.",
    enCapabilities: [
      "Products, variants, categories, units, and services",
      "Import/export tools with SKU and barcode management",
      "Real-time stock on hand and valuation per branch",
      "Stock movements, inter-branch transfers, and low-stock alerts",
    ],
    arCapabilities: [
      "المنتجات والمتغيرات والفئات والوحدات والخدمات",
      "أدوات الاستيراد والتصدير مع إدارة SKU والباركود",
      "متابعة المخزون المتوفر وقيمته لحظياً لكل فرع",
      "حركات المخزون والتحويلات بين الفروع وتنبيهات الانخفاض",
    ],
    screenshots: [
      {
        src: "/screenshots/products.jpg",
        enTitle: "Product Catalog",
        arTitle: "كتالوج المنتجات",
        maskType: "company",
      },
      {
        src: "/screenshots/stock-overview.jpg",
        enTitle: "Stock Overview",
        arTitle: "نظرة عامة على المخزون",
        maskType: "company",
      },
    ],
  },
  {
    id: "purchasing",
    enLabel: "Purchasing",
    arLabel: "المشتريات",
    enTitle: "Purchasing & Suppliers",
    arTitle: "المشتريات والموردون",
    enDesc:
      "Streamline procurement with vendor directories, purchase order workflows, goods receiving, supplier ledgers, and AP aging.",
    arDesc:
      "بسّط عمليات الشراء مع دليل الموردين ودورات أوامر الشراء واستلام البضائع وكشوف الحساب وأعمار الذمم الدائنة.",
    icon: Truck,
    plans: { basic: false, business: true, pro: true },
    enCapabilities: [
      "Purchase order lifecycle: draft, submitted, and received",
      "Receive goods directly into branch inventories",
      "Vendor directory with TRN/tax details and contacts",
      "Supplier ledger and accounts payable aging reports",
    ],
    arCapabilities: [
      "دورة حياة أوامر الشراء: مسودة، مرسل، مستلم",
      "استلام البضائع مباشرة إلى مخزون الفروع",
      "دليل موردين مع الأرقام الضريبية وبيانات الاتصال",
      "كشف حساب المورد وتقارير أعمار الذمم الدائنة",
    ],
    screenshots: [
      {
        src: "/screenshots/purchase-orders.jpg",
        enTitle: "Purchase Orders",
        arTitle: "أوامر الشراء",
        maskType: "company",
      },
      {
        src: "/screenshots/suppliers.jpg",
        enTitle: "Suppliers & Vendors",
        arTitle: "الموردون",
        maskType: "company",
      },
    ],
  },
  {
    id: "finance",
    enLabel: "Finance",
    arLabel: "المالية",
    enTitle: "Supplier Bills & Expenses",
    arTitle: "فواتير الموردين والمصروفات",
    enDesc:
      "Track posted payables, settled vendor payments, due dates, and categorized operating expenses with full audit trails.",
    arDesc:
      "تابع فواتير الموردين والمدفوعات المسددة وتواريخ الاستحقاق ومصروفات التشغيل المصنفة مع سجل تدقيق كامل.",
    icon: Landmark,
    plans: { basic: false, business: true, pro: true },
    enCapabilities: [
      "Supplier bills tracking with payment statuses and due dates",
      "Expense submission, approval, and branch allocation",
      "Customizable expense categories for clean reporting",
      "Complete audit trail for all payables and disbursements",
    ],
    arCapabilities: [
      "تتبع فواتير الموردين وحالات الدفع وتواريخ الاستحقاق",
      "تسجيل واعتماد المصروفات وتخصيصها حسب الفرع",
      "فئات مصروفات قابلة للتخصيص لتقارير دقيقة",
      "سجل تدقيق كامل لجميع المدفوعات والمستحقات",
    ],
    screenshots: [
      {
        src: "/screenshots/supplier-bills.jpg",
        enTitle: "Supplier Bills & Payables",
        arTitle: "فواتير الموردين",
        maskType: "company",
      },
      {
        src: "/screenshots/expenses.jpg",
        enTitle: "Expenses Management",
        arTitle: "إدارة المصروفات",
        maskType: "company",
      },
    ],
  },
  {
    id: "reports",
    enLabel: "Reports",
    arLabel: "التقارير",
    enTitle: "Reports & Analytics",
    arTitle: "التقارير والتحليلات",
    enDesc:
      "Gain executive visibility across sales, invoices, purchases, inventory, expenses, and branch-level performance.",
    arDesc:
      "احصل على رؤية تنفيذية شاملة عبر المبيعات والفواتير والمشتريات والمخزون والمصروفات وأداء الفروع.",
    icon: BarChart3,
    plans: { basic: true, business: true, pro: true },
    enCapabilities: [
      "Sales and invoice aging reports with date filters",
      "Purchases and inventory movement summaries",
      "Operating expense breakdowns by category",
      "Side-by-side branch comparison reports",
    ],
    arCapabilities: [
      "تقارير المبيعات والفواتير مع فلاتر زمنية",
      "ملخصات المشتريات وحركة المخزون",
      "تفصيل مصروفات التشغيل حسب الفئة",
      "تقارير مقارنة الأداء بين الفروع",
    ],
    screenshots: [
      {
        src: "/screenshots/reports-analytics.jpg",
        enTitle: "Reports & Analytics",
        arTitle: "التقارير والتحليلات",
        maskType: "company",
      },
    ],
  },
  {
    id: "administration",
    enLabel: "Security & Plans",
    arLabel: "الصلاحيات والباقات",
    enTitle: "Business Management, Roles & Plans",
    arTitle: "إدارة الأعمال والصلاحيات والباقات",
    enDesc:
      "Control multi-branch operations with granular role-based permissions, user invitations, company settings, and clear plan quotas.",
    arDesc:
      "تحكم في عمليات الفروع المتعددة بصلاحيات دقيقة حسب الدور ودعوات المستخدمين وإعدادات الشركة وحدود الباقات الواضحة.",
    icon: ShieldCheck,
    plans: { basic: true, business: true, pro: true },
    enCapabilities: [
      "Granular role-based access control across all modules",
      "Team user management and secure invitations",
      "Multi-branch configuration and company settings",
      "Transparent subscription limits and 39 module entitlements",
    ],
    arCapabilities: [
      "تحكم دقيق في الصلاحيات حسب الدور لجميع الوحدات",
      "إدارة المستخدمين ودعوات الفريق الآمنة",
      "إعدادات الشركة وتهيئة الفروع المتعددة",
      "حدود اشتراك واضحة وصلاحيات الـ 39 وحدة",
    ],
    screenshots: [
      {
        src: "/screenshots/roles-permissions.jpg",
        enTitle: "Roles & Permissions",
        arTitle: "الأدوار والصلاحيات",
        maskType: "company",
      },
      {
        src: "/screenshots/plans.jpg",
        enTitle: "Subscription Plans",
        arTitle: "خطط الاشتراك",
        maskType: "superadmin",
      },
    ],
  },
];

const PLAN_LABELS: Record<PricingTierId, { en: string; ar: string }> = {
  basic: { en: "Basic", ar: "الأساسية" },
  business: { en: "Business", ar: "الأعمال" },
  pro: { en: "Pro", ar: "الاحترافية" },
};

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

export function FeaturesContent() {
  const { locale, t } = useLanguage();
  const isAr = locale === "ar";
  const [activeId, setActiveId] = useState<string>(ERP_MODULES[0].id);
  const [viewer, setViewer] = useState<{
    moduleId: string;
    index: number;
  } | null>(null);

  useEffect(() => {
    const sections = ERP_MODULES.map((m) => document.getElementById(m.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const viewerModule = viewer
    ? ERP_MODULES.find((m) => m.id === viewer.moduleId) ?? null
    : null;
  const viewerShot =
    viewer && viewerModule
      ? viewerModule.screenshots[viewer.index] ?? viewerModule.screenshots[0]
      : null;

  useEffect(() => {
    if (!viewer) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewer(null);
      if (!viewerModule || viewerModule.screenshots.length < 2) return;
      if (e.key === "ArrowRight") {
        setViewer({
          moduleId: viewer.moduleId,
          index: (viewer.index + 1) % viewerModule.screenshots.length,
        });
      }
      if (e.key === "ArrowLeft") {
        setViewer({
          moduleId: viewer.moduleId,
          index:
            (viewer.index - 1 + viewerModule.screenshots.length) %
            viewerModule.screenshots.length,
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewer, viewerModule]);

  return (
    <div>
      <PageHeader
        title={t.pages.features.title}
        subtitle={t.pages.features.subtitle}
      />

      {/* Sticky Module Navigation */}
      <nav
        aria-label={isAr ? "التنقل بين الوحدات" : "Module navigation"}
        className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur-md"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3">
            {ERP_MODULES.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeId === mod.id;
              return (
                <a
                  key={mod.id}
                  href={`#${mod.id}`}
                  onClick={() => setActiveId(mod.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{isAr ? mod.arLabel : mod.enLabel}</span>
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 9 Detailed ERP Modules */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {ERP_MODULES.map((mod, idx) => {
            const Icon = mod.icon;
            const capabilities = isAr ? mod.arCapabilities : mod.enCapabilities;
            const planNote = isAr ? mod.arPlanNote : mod.enPlanNote;
            const reverse = idx % 2 === 1;

            return (
              <article
                key={mod.id}
                id={mod.id}
                className="scroll-mt-32 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:p-10"
              >
                <div
                  className={cn(
                    "grid items-center gap-8 lg:grid-cols-12 lg:gap-10",
                    reverse && "lg:[&>*:first-child]:order-2"
                  )}
                >
                  {/* Module Details */}
                  <div className="lg:col-span-5">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                        {isAr ? `وحدة ${idx + 1}` : `Module ${idx + 1}`}
                      </span>
                    </div>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                      {isAr ? mod.arTitle : mod.enTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {isAr ? mod.arDesc : mod.enDesc}
                    </p>

                    {/* Plan Availability Badges */}
                    <div className="mt-5">
                      <p className="mb-2 text-xs font-semibold text-muted-foreground">
                        {isAr ? "متوفر في الباقات:" : "Available on plans:"}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {pricingTiers.map((tier) => {
                          const enabled = mod.plans[tier.id];
                          return (
                            <span
                              key={tier.id}
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium",
                                enabled
                                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                  : "border-border bg-muted/50 text-muted-foreground line-through"
                              )}
                            >
                              {enabled && <Check className="h-3 w-3" />}
                              <span>
                                {isAr
                                  ? PLAN_LABELS[tier.id].ar
                                  : PLAN_LABELS[tier.id].en}
                              </span>
                            </span>
                          );
                        })}
                      </div>
                      {planNote && (
                        <p className="mt-2 text-xs text-muted-foreground">
                          {planNote}
                        </p>
                      )}
                    </div>

                    {/* Key Capabilities */}
                    <ul className="mt-6 space-y-2.5">
                      {capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-sm text-foreground/90"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Screenshots */}
                  <div className="space-y-4 lg:col-span-7">
                    {mod.screenshots.map((shot, shotIdx) => (
                      <div
                        key={shot.src}
                        className="group overflow-hidden rounded-2xl border border-border bg-[#070d19] shadow-md"
                      >
                        <div className="flex items-center justify-between border-b border-white/10 bg-[#0b1320] px-4 py-2.5">
                          <span className="truncate text-xs font-medium text-white/90">
                            {isAr ? shot.arTitle : shot.enTitle}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setViewer({ moduleId: mod.id, index: shotIdx })
                            }
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-white/90 transition-colors hover:bg-white/15"
                            aria-label={
                              isAr ? "عرض بملء الشاشة" : "View fullscreen"
                            }
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                            <span>{isAr ? "ملء الشاشة" : "Fullscreen"}</span>
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setViewer({ moduleId: mod.id, index: shotIdx })
                          }
                          className="relative block w-full cursor-zoom-in overflow-hidden text-start"
                        >
                          <Image
                            src={shot.src}
                            alt={isAr ? shot.arTitle : shot.enTitle}
                            width={1920}
                            height={1080}
                            priority={idx === 0 && shotIdx === 0}
                            className="h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                            sizes="(max-width: 1024px) 100vw, 60vw"
                          />
                          <EmailMask maskType={shot.maskType} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}

          {/* Pro-only Accounting Note */}
          <div className="rounded-3xl border border-primary/25 bg-primary/5 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div>
                <span className="inline-flex items-center rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                  {isAr ? "متوفر في باقة الاحترافية فقط" : "Pro Plan Exclusive"}
                </span>
                <h3 className="mt-3 text-xl font-bold text-foreground">
                  {isAr
                    ? "المحاسبة والأستاذ العام"
                    : "Accounting & General Ledger"}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                  {isAr
                    ? "يتضمن دليل الحسابات، قيود اليومية، دفتر الأستاذ العام، ميزان المراجعة، وإعدادات المحاسبة — جميعها متوفرة في باقة الاحترافية (499 د.إ / شهرياً)."
                    : "Includes Chart of Accounts, Journal Entries, General Ledger, Trial Balance, and Accounting Settings — available exclusively on the Pro plan (499 AED / month)."}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  href="/pricing"
                  className={buttonVariants({ variant: "primary", size: "sm" })}
                >
                  <span>{t.nav.pricing}</span>
                  <ArrowRight className="ms-1.5 h-4 w-4 rtl:rotate-180" />
                </Link>
                <Link
                  href="/book-a-demo"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  {t.nav.bookDemo}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Viewer Modal */}
      {viewer && viewerModule && viewerShot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? viewerShot.arTitle : viewerShot.enTitle}
          onClick={() => setViewer(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-7xl overflow-auto rounded-2xl border border-white/15 bg-[#070d19] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0b1320]/95 px-4 py-3 backdrop-blur">
              <div className="min-w-0">
                <span className="block truncate text-sm font-semibold text-white">
                  {isAr ? viewerShot.arTitle : viewerShot.enTitle}
                </span>
                <span className="block truncate text-xs text-white/60">
                  {isAr ? viewerModule.arTitle : viewerModule.enTitle}
                  {viewerModule.screenshots.length > 1
                    ? ` (${viewer.index + 1}/${viewerModule.screenshots.length})`
                    : ""}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {viewerModule.screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setViewer({
                          moduleId: viewer.moduleId,
                          index:
                            (viewer.index - 1 + viewerModule.screenshots.length) %
                            viewerModule.screenshots.length,
                        })
                      }
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                      aria-label={isAr ? "الصورة السابقة" : "Previous screenshot"}
                    >
                      <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setViewer({
                          moduleId: viewer.moduleId,
                          index:
                            (viewer.index + 1) % viewerModule.screenshots.length,
                        })
                      }
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                      aria-label={isAr ? "الصورة التالية" : "Next screenshot"}
                    >
                      <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setViewer(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label={isAr ? "إغلاق" : "Close"}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="relative w-full">
              <Image
                src={viewerShot.src}
                alt={isAr ? viewerShot.arTitle : viewerShot.enTitle}
                width={1920}
                height={1080}
                className="h-auto w-full object-contain"
                sizes="100vw"
              />
              <EmailMask maskType={viewerShot.maskType} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
