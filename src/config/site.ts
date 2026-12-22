export const siteConfig = {
  name: "iDesignOne",
  tagline: "Business Management Platform",
  parentBrand: "iDesign Shopping",
  domain: "https://idesignone.com",
  loginUrl: "https://pos.idesignone.com/",
  supportEmail: "support@idesignone.com",
  salesEmail: "sales@idesignone.com",
  social: {
    linkedin: "https://www.linkedin.com",
    x: "https://x.com",
  },
} as const;

export type PricingTierId = "basic" | "business" | "pro";

export type PricingTier = {
  id: PricingTierId;
  monthlyPriceAed: number;
  usersLimit: number;
  branchesLimit: number;
  modulesCount: number;
  highlighted?: boolean;
  ctaHref: string;
};

export const pricingTiers: PricingTier[] = [
  {
    id: "basic",
    monthlyPriceAed: 99,
    usersLimit: 3,
    branchesLimit: 1,
    modulesCount: 22,
    highlighted: false,
    ctaHref: "/book-a-demo",
  },
  {
    id: "business",
    monthlyPriceAed: 299,
    usersLimit: 10,
    branchesLimit: 3,
    modulesCount: 33,
    highlighted: true,
    ctaHref: "/book-a-demo",
  },
  {
    id: "pro",
    monthlyPriceAed: 499,
    usersLimit: 50,
    branchesLimit: 10,
    modulesCount: 39,
    highlighted: false,
    ctaHref: "/contact",
  },
];

export type PricingComparisonFeature = {
  key: string;
  en: string;
  ar: string;
  plans: Record<PricingTierId, boolean>;
};

export const pricingComparisonFeatures: PricingComparisonFeature[] = [
  { key: "point_of_sale", en: "Point of Sale", ar: "نقاط البيع", plans: { basic: true, business: true, pro: true } },
  { key: "products", en: "Products", ar: "المنتجات", plans: { basic: true, business: true, pro: true } },
  { key: "categories", en: "Categories", ar: "الفئات", plans: { basic: true, business: true, pro: true } },
  { key: "units", en: "Units", ar: "الوحدات", plans: { basic: true, business: true, pro: true } },
  { key: "services", en: "Services", ar: "الخدمات", plans: { basic: true, business: true, pro: true } },
  { key: "customers", en: "Customers", ar: "العملاء", plans: { basic: true, business: true, pro: true } },
  { key: "quotations", en: "Quotations", ar: "عروض الأسعار", plans: { basic: true, business: true, pro: true } },
  { key: "invoices", en: "Invoices", ar: "الفواتير", plans: { basic: true, business: true, pro: true } },
  { key: "delivery_notes", en: "Delivery Notes", ar: "إشعارات التسليم", plans: { basic: true, business: true, pro: true } },
  { key: "purchase_orders", en: "Purchase Orders", ar: "أوامر الشراء", plans: { basic: false, business: true, pro: true } },
  { key: "suppliers", en: "Suppliers", ar: "الموردون", plans: { basic: false, business: true, pro: true } },
  { key: "supplier_bills_payments", en: "Supplier Bills & Payments", ar: "فواتير ومدفوعات الموردين", plans: { basic: false, business: true, pro: true } },
  { key: "stock_inventory", en: "Stock & Inventory", ar: "المخزون والجرد", plans: { basic: false, business: true, pro: true } },
  { key: "stock_movements", en: "Stock Movements", ar: "حركات المخزون", plans: { basic: false, business: true, pro: true } },
  { key: "stock_transfers", en: "Stock Transfers", ar: "تحويلات المخزون", plans: { basic: false, business: true, pro: true } },
  { key: "low_stock", en: "Low Stock", ar: "تنبيهات انخفاض المخزون", plans: { basic: false, business: true, pro: true } },
  { key: "expenses", en: "Expenses", ar: "المصروفات", plans: { basic: false, business: true, pro: true } },
  { key: "accounting_general_ledger", en: "Accounting & General Ledger", ar: "المحاسبة والأستاذ العام", plans: { basic: false, business: false, pro: true } },
  { key: "chart_of_accounts", en: "Chart of Accounts", ar: "دليل الحسابات", plans: { basic: false, business: false, pro: true } },
  { key: "journal_entries", en: "Journal Entries", ar: "قيود اليومية", plans: { basic: false, business: false, pro: true } },
  { key: "general_ledger", en: "General Ledger", ar: "دفتر الأستاذ العام", plans: { basic: false, business: false, pro: true } },
  { key: "trial_balance", en: "Trial Balance", ar: "ميزان المراجعة", plans: { basic: false, business: false, pro: true } },
  { key: "accounting_settings", en: "Accounting Settings", ar: "إعدادات المحاسبة", plans: { basic: false, business: false, pro: true } },
  { key: "reports", en: "Reports", ar: "التقارير", plans: { basic: true, business: true, pro: true } },
  { key: "sales_reports", en: "Sales Reports", ar: "تقارير المبيعات", plans: { basic: true, business: true, pro: true } },
  { key: "invoices_reports", en: "Invoices Reports", ar: "تقارير الفواتير", plans: { basic: true, business: true, pro: true } },
  { key: "purchases_reports", en: "Purchases Reports", ar: "تقارير المشتريات", plans: { basic: true, business: true, pro: true } },
  { key: "inventory_reports", en: "Inventory Reports", ar: "تقارير المخزون", plans: { basic: true, business: true, pro: true } },
  { key: "expenses_reports", en: "Expenses Reports", ar: "تقارير المصروفات", plans: { basic: true, business: true, pro: true } },
  { key: "branches_reports", en: "Branches Reports", ar: "تقارير الفروع", plans: { basic: true, business: true, pro: true } },
  { key: "users_invitations", en: "Users & Invitations", ar: "المستخدمون والدعوات", plans: { basic: true, business: true, pro: true } },
  { key: "roles_permissions", en: "Roles & Permissions", ar: "الأدوار والصلاحيات", plans: { basic: true, business: true, pro: true } },
  { key: "branches", en: "Branches", ar: "الفروع", plans: { basic: true, business: true, pro: true } },
  { key: "company_settings", en: "Company Settings", ar: "إعدادات الشركة", plans: { basic: true, business: true, pro: true } },
  { key: "dashboard", en: "Dashboard", ar: "لوحة التحكم", plans: { basic: true, business: true, pro: true } },
  { key: "sales_history", en: "Sales History", ar: "سجل المبيعات", plans: { basic: true, business: true, pro: true } },
  { key: "expense_categories", en: "Expense Categories", ar: "فئات المصروفات", plans: { basic: false, business: true, pro: true } },
  { key: "accounts_payable_aging", en: "Accounts Payable Aging", ar: "أعمار الذمم الدائنة", plans: { basic: false, business: true, pro: true } },
  { key: "supplier_ledger", en: "Supplier Ledger", ar: "كشف حساب المورد", plans: { basic: false, business: true, pro: true } },
];

// Public MCP identity and capabilities shared by discovery and initialization.
export const mcpServer = {
  protocolVersion: "2025-06-18",
  serverInfo: { name: "com.idesignone/public", version: "1.0.0" },
  capabilities: { tools: { listChanged: false } },
} as const;
