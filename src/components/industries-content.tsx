"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/components/providers";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type IndustryCard = {
  id: string;
  image: string;
  enTag: string;
  arTag: string;
  enTitle: string;
  arTitle: string;
  enDesc: string;
  arDesc: string;
  enBenefits: string[];
  arBenefits: string[];
};

const INDUSTRIES: IndustryCard[] = [
  {
    id: "retail",
    image: "/images/industries/retail.webp",
    enTag: "Multi-Branch Retail",
    arTag: "تجزئة متعددة الفروع",
    enTitle: "Retail Stores & Showrooms",
    arTitle: "متاجر التجزئة والمعارض",
    enDesc:
      "Connect every storefront, cashier counter, and warehouse in one real-time platform with centralized pricing and branch reporting.",
    arDesc:
      "اربط جميع الفروع ونقاط البيع والمستودعات في منصة واحدة فورية مع تسعير مركزي وتقارير مقارنة للأداء.",
    enBenefits: [
      "Fast POS checkout with barcode and SKU lookup",
      "Real-time stock visibility and inter-branch transfers",
      "Branch-level sales, invoice, and expense reports",
      "Role-based permissions for cashiers and managers",
    ],
    arBenefits: [
      "نقطة بيع سريعة مع البحث بالباركود ورمز SKU",
      "متابعة المخزون لحظياً والتحويل بين الفروع",
      "تقارير المبيعات والفواتير والمصروفات لكل فرع",
      "صلاحيات مخصصة للكاشير ومديري الفروع",
    ],
  },
  {
    id: "electronics",
    image: "/images/industries/electronics.webp",
    enTag: "Electronics & Tech",
    arTag: "الإلكترونيات والتقنية",
    enTitle: "Electronics & Tech Showrooms",
    arTitle: "معارض الإلكترونيات والتقنية",
    enDesc:
      "Manage high-value catalogs, B2B quotations, tax invoices, and supplier procurement across every showroom branch.",
    arDesc:
      "أدر كتالوجات الأجهزة عالية القيمة وعروض الأسعار والفواتير الضريبية ومشتريات الموردين عبر جميع المعارض.",
    enBenefits: [
      "Organized categories, SKUs, and product catalogs",
      "Convert customer quotations to invoices in one click",
      "Purchase orders and supplier bill tracking",
      "Low-stock alerts on fast-moving devices",
    ],
    arBenefits: [
      "تنظيم الفئات وأكواد SKU وكتالوج المنتجات",
      "تحويل عروض الأسعار إلى فواتير بنقرة واحدة",
      "تتبع أوامر الشراء وفواتير الموردين",
      "تنبيهات انخفاض المخزون للأجهزة الأكثر طلباً",
    ],
  },
  {
    id: "grocery",
    image: "/images/industries/grocery.webp",
    enTag: "Grocery & Supermarket",
    arTag: "البقالة والسوبرماركت",
    enTitle: "Supermarkets & Grocery Stores",
    arTitle: "السوبرماركت ومتاجر البقالة",
    enDesc:
      "Keep checkout lines moving and shelves stocked with barcode POS, unit management, low-stock alerts, and supplier replenishment.",
    arDesc:
      "حافظ على سرعة الكاشير وتوفر المنتجات على الأرفف مع نقطة بيع بالباركود وإدارة الوحدات وتنبيهات النفاد.",
    enBenefits: [
      "High-speed POS billing with sales history",
      "Flexible product units and category organization",
      "Low-stock alerts and purchase order replenishment",
      "Daily sales and operating expense summaries",
    ],
    arBenefits: [
      "فوترة سريعة عبر نقاط البيع مع سجل المبيعات",
      "إدارة مرنة لوحدات المنتجات وتنظيم الفئات",
      "تنبيهات انخفاض المخزون وإعادة الطلب من الموردين",
      "ملخصات يومية للمبيعات ومصروفات التشغيل",
    ],
  },
  {
    id: "fashion",
    image: "/images/industries/fashion.webp",
    enTag: "Fashion & Boutique",
    arTag: "الأزياء والبوتيكات",
    enTitle: "Fashion Boutiques & Apparel",
    arTitle: "متاجر الأزياء والبوتيكات",
    enDesc:
      "Streamline seasonal collections, customer profiles, smooth boutique checkout, and multi-branch inventory transfers.",
    arDesc:
      "نظّم التشكيلات الموسمية وملفات العملاء وتجربة الدفع السلسة وتحويلات المخزون بين الفروع.",
    enBenefits: [
      "Structured product catalog by category and SKU",
      "Customer profiles with purchase and invoice history",
      "Fast boutique POS checkout across branches",
      "Stock transfers to balance sizes across locations",
    ],
    arBenefits: [
      "كتالوج منتجات منظم حسب الفئة ورمز SKU",
      "ملفات عملاء مع سجل المشتريات والفواتير",
      "نقطة بيع سريعة ومريحة في جميع الفروع",
      "تحويلات مخزون لموازنة التوفر بين الفروع",
    ],
  },
  {
    id: "furniture",
    image: "/images/industries/furniture.webp",
    enTag: "Furniture & Home",
    arTag: "الأثاث والديكور المنزلي",
    enTitle: "Furniture & Home Showrooms",
    arTitle: "معارض الأثاث والمفروشات",
    enDesc:
      "Handle showroom quotations, partial or full invoice payments, delivery notes, and warehouse stock with complete clarity.",
    arDesc:
      "أدر عروض أسعار المعارض والمدفوعات الجزئية أو الكلية وإشعارات التسليم ومخزون المستودعات بوضوح تام.",
    enBenefits: [
      "Official quotations and tax-compliant invoices",
      "Delivery notes linked directly to customer orders",
      "Warehouse stock overview and movement tracking",
      "Supplier bills, payments, and expense tracking",
    ],
    arBenefits: [
      "عروض أسعار رسمية وفواتير ضريبية متكاملة",
      "إشعارات تسليم مرتبطة مباشرة بطلبات العملاء",
      "نظرة عامة على مخزون المستودعات وحركاته",
      "متابعة فواتير الموردين والمدفوعات والمصروفات",
    ],
  },
  {
    id: "hardware",
    image: "/images/industries/hardware.webp",
    enTag: "Hardware & Materials",
    arTag: "مواد البناء والعدد",
    enTitle: "Hardware & Building Materials",
    arTitle: "مواد البناء والعدد والأدوات",
    enDesc:
      "Manage contractor quotes, bulk unit pricing, delivery notes, vendor purchasing, and accounts payable aging in one ERP.",
    arDesc:
      "أدر عروض أسعار المقاولين ووحدات القياس المتعددة وإشعارات التسليم ومشتريات الموردين وأعمار الذمم الدائنة.",
    enBenefits: [
      "Multi-unit catalog for bulk and individual items",
      "Contractor quotations, invoices, and delivery notes",
      "Purchase orders, goods receiving, and supplier ledgers",
      "Stock movement logs and low-stock alerts",
    ],
    arBenefits: [
      "كتالوج متعدد الوحدات للبيع بالجملة والمفرق",
      "عروض أسعار وفواتير وإشعارات تسليم للمقاولين",
      "أوامر الشراء واستلام البضائع وكشوف الموردين",
      "سجل حركات المخزون وتنبيهات انخفاض الكمية",
    ],
  },
  {
    id: "wholesale",
    image: "/images/industries/wholesale.webp",
    enTag: "Wholesale & Distribution",
    arTag: "الجملة والتوزيع",
    enTitle: "Wholesale & Distribution",
    arTitle: "تجارة الجملة والتوزيع",
    enDesc:
      "Run end-to-end B2B trading from supplier purchase orders and warehouse transfers to client billing and payable aging.",
    arDesc:
      "أدر عمليات التجارة بين الشركات من أوامر شراء الموردين وتحويلات المستودعات إلى فوترة العملاء وأعمار الذمم.",
    enBenefits: [
      "Purchase orders, supplier bills, and AP aging reports",
      "Inter-branch stock transfers and inventory valuation",
      "Customer credit limits, quotations, and invoices",
      "Executive purchases, inventory, and sales reports",
    ],
    arBenefits: [
      "أوامر الشراء وفواتير الموردين وأعمار الذمم الدائنة",
      "تحويلات المخزون بين الفروع وتقييم المخزون",
      "الحدود الائتمانية للعملاء وعروض الأسعار والفواتير",
      "تقارير تنفيذية للمشتريات والمخزون والمبيعات",
    ],
  },
  {
    id: "services",
    image: "/images/industries/services.webp",
    enTag: "Professional Services",
    arTag: "الخدمات المهنية",
    enTitle: "Service Businesses & Offices",
    arTitle: "شركات الخدمات والمكاتب",
    enDesc:
      "Bill service packages, manage client records, send quotations and invoices, and track operating expenses effortlessly.",
    arDesc:
      "فوتر باقات الخدمات وأدر ملفات العملاء وأرسل عروض الأسعار والفواتير وتابع مصروفات التشغيل بكل سهولة.",
    enBenefits: [
      "Dedicated services catalog alongside products",
      "Client directory with quotations and tax invoices",
      "Categorized operating expenses with approvals",
      "Optional General Ledger & Trial Balance on Pro",
    ],
    arBenefits: [
      "كتالوج مخصص للخدمات إلى جانب المنتجات",
      "دليل عملاء مع عروض الأسعار والفواتير الضريبية",
      "تصنيف مصروفات التشغيل مع مسار اعتماد واضح",
      "دفتر الأستاذ العام وميزان المراجعة في باقة الاحترافية",
    ],
  },
];

export function IndustriesContent() {
  const { locale, t } = useLanguage();
  const isAr = locale === "ar";

  return (
    <div>
      <PageHeader
        title={t.industries.title}
        subtitle={t.industries.subtitle}
      />

      {/* Responsive Industry Cards Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {INDUSTRIES.map((ind, idx) => {
              const benefits = isAr ? ind.arBenefits : ind.enBenefits;
              return (
                <article
                  key={ind.id}
                  id={ind.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg"
                >
                  {/* Local WebP Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    <Image
                      src={ind.image}
                      alt={isAr ? ind.arTitle : ind.enTitle}
                      fill
                      priority={idx < 2}
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 620px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute start-4 top-4 inline-flex items-center rounded-full border border-white/25 bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {isAr ? ind.arTag : ind.enTag}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {isAr ? ind.arTitle : ind.enTitle}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {isAr ? ind.arDesc : ind.enDesc}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {benefits.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-foreground/90"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Demo CTA */}
                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                      <Link
                        href="/book-a-demo"
                        className={cn(
                          buttonVariants({ variant: "primary", size: "sm" })
                        )}
                      >
                        <span>
                          {isAr ? "احجز عرضاً توضيحياً" : "Book a Demo"}
                        </span>
                        <ArrowRight className="ms-1.5 h-4 w-4 rtl:rotate-180" />
                      </Link>
                      <Link
                        href="/features"
                        className={buttonVariants({
                          variant: "outline",
                          size: "sm",
                        })}
                      >
                        {isAr ? "استكشف المميزات" : "Explore Features"}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-16 rounded-3xl border border-primary/25 bg-primary/5 p-8 text-center sm:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {isAr
                ? "هل تبحث عن إعداد مخصص لنشاطك التجاري؟"
                : "Need a tailored walkthrough for your business?"}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {isAr
                ? "شاهد كيف تتكيف iDesignOne مع فروعك ونقاط البيع والمخزون والمحاسبة في عرض مباشر مع فريقنا."
                : "See how iDesignOne adapts to your branches, POS counters, inventory, and accounting in a live demo with our team."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/book-a-demo"
                className={buttonVariants({ variant: "primary", size: "md" })}
              >
                {t.nav.bookDemo}
              </Link>
              <Link
                href="/pricing"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                {t.nav.pricing}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
