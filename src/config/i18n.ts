export type Locale = "en" | "ar";

export const dictionaries = {
  en: {
    brand: {
      name: "iDesignOne",
      by: "By iDesign Shopping",
      tagline: "Business Management Platform",
    },
    nav: {
      solutions: "Solutions",
      features: "Features",
      industries: "Industries",
      pricing: "Pricing",
      about: "About",
      support: "Support",
      contact: "Contact",
      login: "Login",
      bookDemo: "Book a Demo",
      megaMenu: {
        title: "Platform Modules",
        subtitle: "Unified operations across every department and branch.",
        viewAll: "Explore all solutions",
        items: [
          {
            key: "pos",
            title: "Point of Sale (POS)",
            desc: "Fast checkout, barcode scanning, and multi-payment support.",
            href: "/solutions#pos",
          },
          {
            key: "sales",
            title: "Sales & Quotations",
            desc: "Manage orders, invoices, returns, and customer pricing.",
            href: "/solutions#sales",
          },
          {
            key: "purchasing",
            title: "Purchasing & Suppliers",
            desc: "Purchase orders, vendor bills, and goods receiving.",
            href: "/solutions#purchasing",
          },
          {
            key: "inventory",
            title: "Inventory Control",
            desc: "Real-time stock levels, transfers, and low-stock alerts.",
            href: "/solutions#inventory",
          },
          {
            key: "crm",
            title: "CRM & Loyalty",
            desc: "Customer profiles, purchase history, and engagement.",
            href: "/solutions#crm",
          },
          {
            key: "finance",
            title: "Finance & Accounting",
            desc: "General ledger, expenses, payables, and receivables.",
            href: "/solutions#finance",
          },
          {
            key: "reporting",
            title: "Reporting & Analytics",
            desc: "Live dashboards, margin insights, and exportable reports.",
            href: "/solutions#reporting",
          },
          {
            key: "branches",
            title: "Multi-Branch Management",
            desc: "Centralized control across all stores and warehouses.",
            href: "/solutions#branches",
          },
        ],
      },
    },
    hero: {
      badge: "Enterprise Business Management Platform",
      title: "One Platform. Complete Business Control.",
      subtitle:
        "Unify point of sale, inventory, sales, purchasing, CRM, finance, and multi-branch operations in a single modern workspace built by iDesign Shopping.",
      primaryCta: "Book a Demo",
      secondaryCta: "Explore Solutions",
      loginNote: "Already a customer? Sign in to POS",
    },
    dashboard: {
      title: "Interactive Platform Preview",
      subtitle:
        "Switch between core operational views to see how iDesignOne connects your front-of-house and back-office.",
      tabs: [
        {
          id: "overview",
          label: "Executive Overview",
          heading: "Unified Multi-Branch Operations",
          description:
            "Monitor branch activity, inventory health, and daily order flow from one centralized command center.",
          cards: [
            { label: "Active Branches", value: "Centralized Sync" },
            { label: "Stock Status", value: "Real-Time Tracking" },
            { label: "Financial Ledger", value: "Automated Entries" },
          ],
        },
        {
          id: "pos",
          label: "POS & Checkout",
          heading: "Fast, Reliable Point of Sale",
          description:
            "Process sales, apply discounts, handle returns, and sync every transaction directly to inventory and accounting.",
          cards: [
            { label: "Checkout Flow", value: "Barcode & Touch" },
            { label: "Shift Management", value: "Cash & Card Recon" },
            { label: "Receipt Options", value: "Print & Digital" },
          ],
        },
        {
          id: "inventory",
          label: "Inventory & Purchasing",
          heading: "End-to-End Stock Visibility",
          description:
            "Track stock across warehouses, automate reorder thresholds, and manage supplier purchase orders.",
          cards: [
            { label: "Warehouse Transfers", value: "Tracked & Approved" },
            { label: "Supplier Orders", value: "PO to Goods Receipt" },
            { label: "Stock Alerts", value: "Low-Stock Thresholds" },
          ],
        },
        {
          id: "finance",
          label: "Finance & Reporting",
          heading: "Clear Financial Control",
          description:
            "Keep ledgers balanced with automated journal entries, expense tracking, and branch-level profit reports.",
          cards: [
            { label: "General Ledger", value: "Real-Time Posting" },
            { label: "Payables & Receivables", value: "Aging & Settlement" },
            { label: "Management Reports", value: "Exportable Statements" },
          ],
        },
      ],
    },
    modules: {
      title: "Everything Your Business Needs to Operate at Scale",
      subtitle:
        "Nine integrated modules designed to eliminate disconnected spreadsheets and manual data entry.",
      items: [
        {
          id: "pos",
          title: "Point of Sale (POS)",
          desc: "Streamlined checkout for retail counters and service desks with instant inventory sync.",
        },
        {
          id: "sales",
          title: "Sales Management",
          desc: "Manage quotations, sales orders, invoicing, and returns from a unified pipeline.",
        },
        {
          id: "purchasing",
          title: "Purchasing",
          desc: "Create purchase orders, track supplier deliveries, and reconcile vendor bills.",
        },
        {
          id: "inventory",
          title: "Inventory Control",
          desc: "Monitor stock levels across locations, manage variants, and prevent stockouts.",
        },
        {
          id: "crm",
          title: "CRM",
          desc: "Build lasting customer relationships with unified profiles and order histories.",
        },
        {
          id: "finance",
          title: "Finance",
          desc: "Track cash flow, manage expenses, and oversee multi-branch financial health.",
        },
        {
          id: "accounting",
          title: "Accounting",
          desc: "Structured chart of accounts, automated journal entries, and clean audit trails.",
        },
        {
          id: "reporting",
          title: "Reporting & Analytics",
          desc: "Actionable operational and financial reports tailored for decision-makers.",
        },
        {
          id: "branches",
          title: "Multi-Branch Management",
          desc: "Standardize pricing, permissions, and stock visibility across every location.",
        },
      ],
    },
    industries: {
      title: "Built for Modern Commercial Enterprises",
      subtitle:
        "Flexible workflows tailored to the operational realities of your sector.",
      cta: "Explore Industries",
      items: [
        {
          id: "retail",
          title: "Retail & Specialty Stores",
          desc: "Fast POS checkout, barcode inventory, and multi-store stock transfers.",
        },
        {
          id: "wholesale",
          title: "Wholesale & Distribution",
          desc: "Bulk order processing, tiered pricing, and warehouse-to-customer fulfillment.",
        },
        {
          id: "fnb",
          title: "Cafés & Quick Service",
          desc: "Rapid order taking, modifier support, and ingredient-level stock tracking.",
        },
        {
          id: "services",
          title: "Service & Multi-Branch Businesses",
          desc: "Centralized invoicing, customer records, and branch-level financial reporting.",
        },
      ],
    },
    pricing: {
      title: "Transparent Plans Built Around Your Scale",
      subtitle:
        "Choose the monthly plan that fits your team size, branches, and operational modules.",
      viewFull: "Compare all 39 modules",
      comparisonTitle: "Plan Comparison",
      comparisonSubtitle: "Compare features and limits across all plans.",
      planDetails: "Plan details",
      monthlyPrice: "Monthly Price",
      perMonth: "per month",
      usersLimit: "Users Limit",
      branchesLimit: "Branches Limit",
      modulesIncluded: "Modules Included",
      included: "Included",
      notIncluded: "Not included",
      tiers: [
        {
          id: "basic",
          name: "Basic Plan",
          badge: "22 Modules",
          priceLabel: "AED 99",
          desc: "For small businesses",
          features: [
            "3 Users Limit",
            "1 Branch Limit",
            "22 Modules Included",
            "Point of Sale, Quotations & Invoices",
            "Sales, Purchases & Inventory Reports",
          ],
          cta: "Book a Demo",
        },
        {
          id: "business",
          name: "Business Plan",
          badge: "33 Modules",
          priceLabel: "AED 299",
          desc: "For growing businesses",
          features: [
            "10 Users Limit",
            "3 Branches Limit",
            "33 Modules Included",
            "Purchase Orders, Suppliers & Stock",
            "Expenses, AP Aging & Supplier Ledger",
          ],
          cta: "Book a Demo",
        },
        {
          id: "pro",
          name: "Pro Plan",
          badge: "39 Modules",
          priceLabel: "AED 499",
          desc: "For established businesses",
          features: [
            "50 Users Limit",
            "10 Branches Limit",
            "39 Modules Included",
            "Full Accounting & General Ledger",
            "Chart of Accounts, Journals & Trial Balance",
          ],
          cta: "Contact Sales",
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Clear answers about deploying and operating iDesignOne.",
      items: [
        {
          q: "How do I log in to my existing iDesignOne account?",
          a: "Click the Login button in the top navigation bar to go directly to https://pos.idesignone.com/.",
        },
        {
          q: "Does iDesignOne support multiple branches and warehouses?",
          a: "Yes. Multi-branch management is built into the core platform, allowing you to monitor stock, sales, and finances across all locations from one dashboard.",
        },
        {
          q: "Can we start with core modules and expand later?",
          a: "Yes. Our modular architecture lets you begin with POS and inventory, then activate purchasing, CRM, and full accounting as your operations grow.",
        },
        {
          q: "Does the platform support both English and Arabic?",
          a: "Yes. iDesignOne is designed for bilingual teams with full English (LTR) and Arabic (RTL) support.",
        },
      ],
    },
    ctaBanner: {
      title: "Ready to Unify Your Business Operations?",
      subtitle:
        "Schedule a personalized walkthrough with our team to see how iDesignOne fits your workflows.",
      primary: "Book a Demo",
      secondary: "Contact Sales",
    },
    footer: {
      description:
        "iDesignOne is an enterprise business management platform by iDesign Shopping, unifying POS, inventory, sales, finance, and multi-branch operations.",
      columns: {
        platform: "Platform",
        company: "Company",
        resources: "Resources",
        legal: "Legal",
      },
      rights: "All rights reserved.",
    },
    pages: {
      solutions: {
        title: "Solutions",
        subtitle:
          "Nine integrated business modules engineered to work together seamlessly.",
      },
      features: {
        title: "Platform Features",
        subtitle:
          "Enterprise-grade capabilities designed for speed, clarity, and operational control.",
        highlights: [
          {
            title: "Unified Data Model",
            desc: "Every POS sale, purchase order, and stock adjustment updates your financial records automatically.",
          },
          {
            title: "Bilingual & RTL Ready",
            desc: "Switch effortlessly between English and Arabic interfaces with native right-to-left layout support.",
          },
          {
            title: "Role-Based Permissions",
            desc: "Control exactly what cashiers, branch managers, and accountants can view and approve.",
          },
          {
            title: "Real-Time Branch Sync",
            desc: "Keep pricing, catalogs, and stock counts synchronized across every storefront and warehouse.",
          },
          {
            title: "Audit-Ready Accounting",
            desc: "Maintain structured ledgers, tax-ready invoices, and traceable journal entries.",
          },
          {
            title: "Responsive Workspace",
            desc: "Operate from desktop, tablet, or mobile devices with a clean, adaptive interface.",
          },
        ],
      },
      about: {
        badge: "By iDesign Shopping",
        title: "About iDesignOne",
        subtitle:
          "A unified ERP and POS platform built by iDesign Shopping to bring clarity, control, and speed to modern commerce.",
        primaryCta: "Book a Demo",
        secondaryCta: "Contact Us",
        whoTitle: "Who We Are",
        whoEyebrow: "About the Platform",
        whoLead:
          "iDesignOne is an all-in-one ERP and Point of Sale platform created by iDesign Shopping.",
        whoBody:
          "Businesses deserve software that connects every department without complexity. Instead of juggling disconnected tools for sales, stock, purchasing, customer records, and accounting, iDesignOne brings daily operations into one cohesive workspace tailored for single-store retailers and multi-branch organizations.",
        whoHighlights: [
          "Unified POS, inventory, purchasing, CRM, and accounting",
          "Designed for retail stores, wholesalers, and service businesses",
          "Built with full English and Arabic (RTL) support",
        ],
        missionTitle: "Our Mission",
        mission:
          "Empower businesses with intelligent, reliable and affordable technology that simplifies operations and improves productivity through one integrated platform.",
        visionTitle: "Our Vision",
        vision:
          "Become a trusted global business software provider, enabling businesses to embrace digital transformation and achieve sustainable growth.",
        valuesEyebrow: "What Guides Us",
        valuesTitle: "Our Core Values",
        valuesSubtitle:
          "Six principles that shape how we design, engineer, and support iDesignOne.",
        values: [
          {
            title: "Operational Clarity",
            desc: "Design interfaces that help teams act quickly with accurate, real-time visibility across every workflow.",
          },
          {
            title: "Modular Flexibility",
            desc: "Support single-store retailers and multi-branch enterprises with plans and modules that fit real needs.",
          },
          {
            title: "Dependable Engineering",
            desc: "Prioritize stability, clean architecture, and long-term maintainability in every release.",
          },
          {
            title: "Everyday Simplicity",
            desc: "Keep powerful ERP and POS capabilities intuitive so teams can adopt the platform with confidence.",
          },
          {
            title: "Structured Control",
            desc: "Protect business operations with clear roles, permissions, and traceable workflows across departments.",
          },
          {
            title: "Connected Growth",
            desc: "Link sales, inventory, suppliers, and finance together so businesses can scale on a unified foundation.",
          },
        ],
        whyEyebrow: "Why iDesignOne",
        whyTitle: "One Platform for Every Core Workflow",
        whySubtitle:
          "Built around the practical realities of running stores, warehouses, and finance teams together.",
        whyItems: [
          {
            title: "Unified ERP & POS",
            desc: "Point of sale, invoicing, quotations, purchasing, inventory, and accounting work seamlessly in one system.",
          },
          {
            title: "Multi-Branch Ready",
            desc: "Manage products, stock transfers, users, and branch-level reports from a centralized workspace.",
          },
          {
            title: "Role-Based Access",
            desc: "Assign clear permissions by role so cashiers, managers, and accountants see exactly what they need.",
          },
          {
            title: "Bilingual EN / AR RTL",
            desc: "Operate smoothly in English and Arabic with native right-to-left layout support across the platform.",
          },
        ],
        ctaTitle: "Ready to See iDesignOne in Action?",
        ctaSubtitle:
          "Schedule a tailored walkthrough with our team or reach out with questions about how iDesignOne fits your business.",
        ctaDemo: "Book a Demo",
        ctaContact: "Contact Sales",
      },
      demo: {
        title: "Book a Demo",
        subtitle:
          "See iDesignOne in action. Tell us about your business and our team will prepare a tailored walkthrough.",
        form: {
          name: "Full Name",
          email: "Work Email",
          company: "Company Name",
          branches: "Number of Branches",
          notes: "What modules are you most interested in?",
          submit: "Request Demo",
          submitting: "Submitting...",
          errorFallback: "Could not submit your request. Please try again.",
          rateLimited: "Too many requests. Please wait a bit and try again.",
          successTitle: "Demo Request Received",
          successDesc:
            "Thank you for your interest in iDesignOne. Our team will reach out shortly to schedule your session.",
        },
      },
      contact: {
        title: "Contact Us",
        subtitle:
          "Have questions about pricing, deployment, or enterprise requirements? We are here to help.",
        form: {
          name: "Full Name",
          email: "Email Address",
          subject: "Subject",
          message: "Message",
          submit: "Send Message",
          submitting: "Sending...",
          errorFallback: "Could not send your message. Please try again.",
          rateLimited: "Too many requests. Please wait a bit and try again.",
          successTitle: "Message Sent",
          successDesc:
            "Thank you for contacting iDesignOne. A representative will respond to your inquiry.",
        },
      },
      support: {
        badge: "Help Center",
        title: "How Can We Help You?",
        subtitle:
          "Find quick answers, access your iDesignOne workspace, or reach our team for onboarding, technical, and billing assistance.",
        searchPlaceholder: "Search FAQs (e.g., login, branches, billing, Arabic)...",
        clearSearch: "Clear",
        noResultsTitle: "No matching questions found",
        noResultsDesc:
          "Try a different keyword or reach out directly at support@idesignone.com.",
        cardsEyebrow: "Support Channels",
        cardsTitle: "Get to the Right Place Quickly",
        cards: [
          {
            title: "Customer Login",
            desc: "Access your live POS and back-office ERP workspace at pos.idesignone.com.",
            action: "Go to Login",
            href: "https://pos.idesignone.com/",
          },
          {
            title: "Technical Support",
            desc: "Email support@idesignone.com for configuration, access, or troubleshooting help.",
            action: "Email Support",
            href: "mailto:support@idesignone.com",
          },
          {
            title: "Guided Onboarding",
            desc: "Schedule a tailored walkthrough or training session for your store and branch teams.",
            action: "Book a Session",
            href: "/book-a-demo",
          },
          {
            title: "Billing & Plans",
            desc: "Review plan features, user and branch limits, or ask about subscription changes.",
            action: "View Plans",
            href: "/pricing",
          },
        ],
        faqEyebrow: "Frequently Asked Questions",
        faqTitle: "Common Questions & Answers",
        faqSubtitle:
          "Quick guidance on accessing and using iDesignOne across your business.",
        faqs: [
          {
            question: "How do I log in to my iDesignOne workspace?",
            answer:
              "Visit pos.idesignone.com and sign in using your registered account email and password. If you cannot access your account, email support@idesignone.com for assistance.",
          },
          {
            question: "Does iDesignOne support English and Arabic (RTL)?",
            answer:
              "Yes. iDesignOne supports both English and Arabic with native right-to-left (RTL) layout across the platform so teams can work in their preferred language.",
          },
          {
            question: "How do I add users or manage branch permissions?",
            answer:
              "Administrators can invite team members and assign roles and permissions under Users & Invitations and Roles & Permissions inside the back-office workspace. Available limits depend on your selected plan.",
          },
          {
            question: "Can I manage multiple branches from one account?",
            answer:
              "Yes. Multi-branch support lets you organize branches, manage stock transfers, and view branch-level reports from a single centralized dashboard according to your plan.",
          },
          {
            question: "How can I request onboarding or staff training?",
            answer:
              "Use the Book a Demo page to request a guided walkthrough or training session tailored to your workflows, or email support@idesignone.com to coordinate with our team.",
          },
          {
            question: "Where can I review pricing, plan limits, or billing questions?",
            answer:
              "Visit the Pricing page to compare Basic, Business, and Pro plans side by side. For billing inquiries or plan adjustments, contact us via support@idesignone.com or the Contact page.",
          },
        ],
        ctaTitle: "Still Need Help?",
        ctaSubtitle:
          "Send us an email at support@idesignone.com or use our contact form and our team will get back to you.",
        ctaEmail: "Email support@idesignone.com",
        ctaContact: "Contact Us",
      },
      privacy: {
        title: "Privacy Policy",
        updated: "Last updated: December 2026",
        sections: [
          {
            heading: "1. Information We Collect",
            body: "When you submit a demo request or contact form on idesignone.com, we collect the contact details you provide—such as your name, work email, company name, and inquiry message—solely to respond to your request.",
          },
          {
            heading: "2. How We Use Information",
            body: "We use submitted information to schedule product demonstrations, answer inquiries, and provide requested support. We do not sell or rent your personal information to third parties.",
          },
          {
            heading: "3. Data Security & Retention",
            body: "We implement appropriate technical and organizational measures to protect your information and retain it only as long as necessary to fulfill the purpose for which it was collected.",
          },
          {
            heading: "4. Contact",
            body: "For privacy-related questions, please contact us at support@idesignone.com.",
          },
        ],
      },
      terms: {
        title: "Terms of Service",
        updated: "Last updated: December 2026",
        sections: [
          {
            heading: "1. Acceptance of Terms",
            body: "By accessing idesignone.com, you agree to comply with these Terms of Service and all applicable laws and regulations.",
          },
          {
            heading: "2. Platform Access",
            body: "Access to the iDesignOne Business Management Platform (including pos.idesignone.com) is governed by your organization's subscription agreement with iDesign Shopping.",
          },
          {
            heading: "3. Intellectual Property",
            body: "All content, trademarks, logos, and software associated with iDesignOne are the property of iDesign Shopping and may not be reproduced without permission.",
          },
          {
            heading: "4. Contact",
            body: "For questions regarding these terms, please contact support@idesignone.com.",
          },
        ],
      },
    },
  },
  ar: {
    brand: {
      name: "iDesignOne",
      by: "من iDesign Shopping",
      tagline: "منصة إدارة الأعمال المتكاملة",
    },
    nav: {
      solutions: "الحلول",
      features: "المزايا",
      industries: "القطاعات",
      pricing: "الأسعار",
      about: "عن المنصة",
      support: "الدعم",
      contact: "تواصل معنا",
      login: "تسجيل الدخول",
      bookDemo: "احجز عرضاً توضيحياً",
      megaMenu: {
        title: "وحدات المنصة",
        subtitle: "عمليات موحدة عبر كل قسم وفرع في مؤسستك.",
        viewAll: "استكشف جميع الحلول",
        items: [
          {
            key: "pos",
            title: "نقاط البيع (POS)",
            desc: "إتمام سريع للمبيعات، مسح الباركود، وتعدد طرق الدفع.",
            href: "/solutions#pos",
          },
          {
            key: "sales",
            title: "المبيعات وعروض الأسعار",
            desc: "إدارة الطلبات والفواتير والمرتجعات وتسعير العملاء.",
            href: "/solutions#sales",
          },
          {
            key: "purchasing",
            title: "المشتريات والموردون",
            desc: "أوامر الشراء وفواتير الموردين واستلام البضائع.",
            href: "/solutions#purchasing",
          },
          {
            key: "inventory",
            title: "إدارة المخزون",
            desc: "تتبع فوري للكميات، التحويلات، وتنبيهات انخفاض المخزون.",
            href: "/solutions#inventory",
          },
          {
            key: "crm",
            title: "إدارة علاقات العملاء",
            desc: "ملفات العملاء وسجل المشتريات وبرامج الولاء.",
            href: "/solutions#crm",
          },
          {
            key: "finance",
            title: "المالية والمحاسبة",
            desc: "دفتر الأستاذ العام، المصروفات، والذمم المدينة والدائنة.",
            href: "/solutions#finance",
          },
          {
            key: "reporting",
            title: "التقارير والتحليلات",
            desc: "لوحات متابعة مباشرة وتقارير قابلة للتصدير.",
            href: "/solutions#reporting",
          },
          {
            key: "branches",
            title: "إدارة الفروع المتعددة",
            desc: "تحكم مركزي عبر جميع المتاجر والمستودعات.",
            href: "/solutions#branches",
          },
        ],
      },
    },
    hero: {
      badge: "منصة إدارة الأعمال للمؤسسات",
      title: "منصة واحدة. تحكم كامل بأعمالك.",
      subtitle:
        "وحّد نقاط البيع والمخزون والمبيعات والمشتريات وإدارة العملاء والمالية والفروع المتعددة في بيئة عمل حديثة من تطوير iDesign Shopping.",
      primaryCta: "احجز عرضاً توضيحياً",
      secondaryCta: "استكشف الحلول",
      loginNote: "لديك حساب بالفعل؟ سجّل الدخول إلى نقاط البيع",
    },
    dashboard: {
      title: "معاينة تفاعلية للمنصة",
      subtitle:
        "تنقّل بين واجهات التشغيل الأساسية لترى كيف تربط iDesignOne بين المبيعات والمكتب الخلفي.",
      tabs: [
        {
          id: "overview",
          label: "نظرة تنفيذية",
          heading: "عمليات موحدة متعددة الفروع",
          description:
            "راقب نشاط الفروع وحالة المخزون وتدفق الطلبات اليومي من مركز تحكم واحد.",
          cards: [
            { label: "الفروع النشطة", value: "مزامنة مركزية" },
            { label: "حالة المخزون", value: "تتبع فوري" },
            { label: "السجل المالي", value: "قيود آلية" },
          ],
        },
        {
          id: "pos",
          label: "نقاط البيع",
          heading: "نقاط بيع سريعة وموثوقة",
          description:
            "أتمم المبيعات، طبّق الخصومات، عالج المرتجعات، وزامن كل عملية مباشرة مع المخزون والمحاسبة.",
          cards: [
            { label: "مسار الدفع", value: "باركود ولمس" },
            { label: "إدارة الورديات", value: "مطابقة النقد والبطاقات" },
            { label: "خيارات الإيصالات", value: "طباعة ورقمي" },
          ],
        },
        {
          id: "inventory",
          label: "المخزون والمشتريات",
          heading: "رؤية شاملة للمخزون",
          description:
            "تتبع الكميات عبر المستودعات، فعّل تنبيهات إعادة الطلب، وأدر أوامر الشراء.",
          cards: [
            { label: "تحويلات المستودعات", value: "متابعة واعتماد" },
            { label: "طلبات الموردين", value: "من أمر الشراء للاستلام" },
            { label: "تنبيهات المخزون", value: "حدود إعادة الطلب" },
          ],
        },
        {
          id: "finance",
          label: "المالية والتقارير",
          heading: "تحكم مالي واضح",
          description:
            "حافظ على توازن الدفاتر عبر القيود الآلية وتتبع المصروفات وتقارير الأرباح لكل فرع.",
          cards: [
            { label: "دفتر الأستاذ العام", value: "ترحيل فوري" },
            { label: "الذمم المالية", value: "متابعة وتسوية" },
            { label: "التقارير الإدارية", value: "قوائم قابلة للتصدير" },
          ],
        },
      ],
    },
    modules: {
      title: "كل ما تحتاجه مؤسستك للتشغيل والتوسع",
      subtitle:
        "تسع وحدات متكاملة مصممة للاستغناء عن الجداول المنفصلة والإدخال اليدوي.",
      items: [
        {
          id: "pos",
          title: "نقاط البيع (POS)",
          desc: "تجربة دفع سلسة لمتاجر التجزئة ومراكز الخدمة مع مزامنة فورية للمخزون.",
        },
        {
          id: "sales",
          title: "إدارة المبيعات",
          desc: "إدارة عروض الأسعار وأوامر البيع والفواتير والمرتجعات من مسار واحد.",
        },
        {
          id: "purchasing",
          title: "المشتريات",
          desc: "إنشاء أوامر الشراء، متابعة توريدات الموردين، ومطابقة الفواتير.",
        },
        {
          id: "inventory",
          title: "إدارة المخزون",
          desc: "مراقبة الكميات عبر المواقع وإدارة الأصناف ومنع نفاد المخزون.",
        },
        {
          id: "crm",
          title: "علاقات العملاء (CRM)",
          desc: "بناء علاقات مستدامة مع العملاء عبر ملفات موحدة وسجل طلبات كامل.",
        },
        {
          id: "finance",
          title: "الإدارة المالية",
          desc: "تتبع التدفقات النقدية والمصروفات ومتابعة الأداء المالي للفروع.",
        },
        {
          id: "accounting",
          title: "المحاسبة",
          desc: "دليل حسابات منظم، قيود يومية آلية، وسجلات تدقيق واضحة.",
        },
        {
          id: "reporting",
          title: "التقارير والتحليلات",
          desc: "تقارير تشغيلية ومالية دقيقة تدعم اتخاذ القرار.",
        },
        {
          id: "branches",
          title: "إدارة الفروع المتعددة",
          desc: "توحيد التسعير والصلاحيات ورؤية المخزون عبر جميع الفروع.",
        },
      ],
    },
    industries: {
      title: "مصممة للشركات التجارية الحديثة",
      subtitle: "مسارات عمل مرنة تناسب طبيعة التشغيل في قطاعك.",
      cta: "استكشف القطاعات",
      items: [
        {
          id: "retail",
          title: "التجزئة والمتاجر المتخصصة",
          desc: "نقاط بيع سريعة، جرد بالباركود، وتحويلات مخزنية بين الفروع.",
        },
        {
          id: "wholesale",
          title: "الجملة والتوزيع",
          desc: "معالجة الطلبات الكبيرة، تسعير متعدد المستويات، وإدارة المستودعات.",
        },
        {
          id: "fnb",
          title: "المقاهي والخدمة السريعة",
          desc: "استقبال سريع للطلبات، خيارات التخصيص، وتتبع المكونات.",
        },
        {
          id: "services",
          title: "الخدمات والشركات متعددة الفروع",
          desc: "فوترة مركزية، سجلات عملاء موحدة، وتقارير مالية لكل فرع.",
        },
      ],
    },
    pricing: {
      title: "خطط واضحة تناسب حجم أعمالك",
      subtitle:
        "اختر الباقة الشهرية المناسبة لعدد المستخدمين والفروع والوحدات التشغيلية.",
      viewFull: "مقارنة جميع الوحدات الـ 39",
      comparisonTitle: "مقارنة الباقات",
      comparisonSubtitle: "قارن المزايا والحدود عبر جميع الباقات.",
      planDetails: "تفاصيل الباقة",
      monthlyPrice: "السعر الشهري",
      perMonth: "شهرياً",
      usersLimit: "حد المستخدمين",
      branchesLimit: "حد الفروع",
      modulesIncluded: "الوحدات المشمولة",
      included: "مشمول",
      notIncluded: "غير مشمول",
      tiers: [
        {
          id: "basic",
          name: "الباقة الأساسية",
          badge: "22 وحدة",
          priceLabel: "99 درهم",
          desc: "للشركات الصغيرة",
          features: [
            "حتى 3 مستخدمين",
            "فرع واحد",
            "22 وحدة مشمولة",
            "نقاط البيع وعروض الأسعار والفواتير",
            "تقارير المبيعات والمشتريات والمخزون",
          ],
          cta: "احجز عرضاً توضيحياً",
        },
        {
          id: "business",
          name: "باقة الأعمال",
          badge: "33 وحدة",
          priceLabel: "299 درهم",
          desc: "للشركات النامية",
          features: [
            "حتى 10 مستخدمين",
            "حتى 3 فروع",
            "33 وحدة مشمولة",
            "أوامر الشراء والموردون والمخزون",
            "المصروفات وأعمار الذمم وكشف المورد",
          ],
          cta: "احجز عرضاً توضيحياً",
        },
        {
          id: "pro",
          name: "الباقة الاحترافية",
          badge: "39 وحدة",
          priceLabel: "499 درهم",
          desc: "للشركات الراسخة",
          features: [
            "حتى 50 مستخدماً",
            "حتى 10 فروع",
            "39 وحدة مشمولة",
            "المحاسبة الكاملة والأستاذ العام",
            "دليل الحسابات والقيود وميزان المراجعة",
          ],
          cta: "تواصل مع المبيعات",
        },
      ],
    },
    faq: {
      title: "الأسئلة الشائعة",
      subtitle: "إجابات واضحة حول تشغيل واستخدام منصة iDesignOne.",
      items: [
        {
          q: "كيف أسجل الدخول إلى حسابي الحالي في iDesignOne؟",
          a: "اضغط على زر تسجيل الدخول في شريط التنقل العلوي للانتقال مباشرة إلى https://pos.idesignone.com/.",
        },
        {
          q: "هل تدعم المنصة تعدد الفروع والمستودعات؟",
          a: "نعم، إدارة الفروع المتعددة مدمجة في صميم المنصة لمتابعة المخزون والمبيعات والمالية من لوحة واحدة.",
        },
        {
          q: "هل يمكننا البدء بالوحدات الأساسية والتوسع لاحقاً؟",
          a: "نعم، تتيح البنية المرنة البدء بنقاط البيع والمخزون ثم تفعيل المشتريات وCRM والمحاسبة مع نمو أعمالك.",
        },
        {
          q: "هل تدعم المنصة اللغتين العربية والإنجليزية؟",
          a: "نعم، صُممت iDesignOne للفرق ثنائية اللغة مع دعم كامل للغة العربية (RTL) والإنجليزية (LTR).",
        },
      ],
    },
    ctaBanner: {
      title: "هل أنت مستعد لتوحيد عمليات أعمالك؟",
      subtitle:
        "احجز جلسة تعريفية مخصصة مع فريقنا لترى كيف تتلاءم iDesignOne مع متطلباتك.",
      primary: "احجز عرضاً توضيحياً",
      secondary: "تواصل مع المبيعات",
    },
    footer: {
      description:
        "iDesignOne هي منصة إدارة أعمال متكاملة من iDesign Shopping، توحد نقاط البيع والمخزون والمبيعات والمالية وإدارة الفروع.",
      columns: {
        platform: "المنصة",
        company: "الشركة",
        resources: "الموارد",
        legal: "القانونية",
      },
      rights: "جميع الحقوق محفوظة.",
    },
    pages: {
      solutions: {
        title: "الحلول",
        subtitle: "تسع وحدات أعمال متكاملة مصممة للعمل معاً بسلاسة.",
      },
      features: {
        title: "مزايا المنصة",
        subtitle: "قدرات مؤسسية مصممة للسرعة والوضوح والتحكم التشغيلي.",
        highlights: [
          {
            title: "نموذج بيانات موحد",
            desc: "كل عملية بيع أو أمر شراء أو تعديل مخزني يحدّث السجلات المالية تلقائياً.",
          },
          {
            title: "دعم كامل للعربية والإنجليزية",
            desc: "تنقل سلس بين الواجهات العربية (RTL) والإنجليزية (LTR).",
          },
          {
            title: "صلاحيات حسب الدور",
            desc: "تحكم دقيق في ما يمكن لكل موظف أو مدير فرع أو محاسب عرضه واعتماده.",
          },
          {
            title: "مزامنة فورية للفروع",
            desc: "حافظ على تطابق الأسعار والكتالوجات والكميات عبر كل فرع ومستودع.",
          },
          {
            title: "محاسبة جاهزة للتدقيق",
            desc: "دفاتر منظمة وفواتير واضحة وقيود يومية قابلة للتتبع.",
          },
          {
            title: "واجهة متجاوبة",
            desc: "اعمل من أجهزة الكمبيوتر أو الأجهزة اللوحية أو الهواتف بسلاسة.",
          },
        ],
      },
      about: {
        badge: "من تطوير iDesign Shopping",
        title: "عن iDesignOne",
        subtitle:
          "منصة ERP ونقاط بيع موحدة من تطوير iDesign Shopping لمنح التجارة الحديثة وضوحاً وتحكماً وسرعة أكبر.",
        primaryCta: "احجز عرضاً توضيحياً",
        secondaryCta: "تواصل معنا",
        whoTitle: "من نحن",
        whoEyebrow: "عن المنصة",
        whoLead:
          "iDesignOne هي منصة متكاملة لإدارة موارد المؤسسات (ERP) ونقاط البيع (POS) من تطوير iDesign Shopping.",
        whoBody:
          "تستحق الشركات برمجيات تربط كل قسم دون تعقيد. بدلاً من التنقل بين أدوات منفصلة للمبيعات والمخزون والمشتريات وسجلات العملاء والمحاسبة، تجمع iDesignOne العمليات اليومية في مساحة عمل واحدة متماسكة تناسب متاجر التجزئة الفردية والمؤسسات متعددة الفروع.",
        whoHighlights: [
          "نقاط بيع ومخزون ومشتريات وCRM ومحاسبة في منصة واحدة",
          "مصممة لمتاجر التجزئة وتجارة الجملة وشركات الخدمات",
          "دعم كامل للغتين العربية (RTL) والإنجليزية",
        ],
        missionTitle: "رسالتنا",
        mission:
          "تمكين الشركات من خلال تقنية ذكية وموثوقة ومناسبة التكلفة تبسّط العمليات وتحسّن الإنتاجية عبر منصة واحدة متكاملة.",
        visionTitle: "رؤيتنا",
        vision:
          "أن نصبح مزوّداً عالمياً موثوقاً لبرمجيات الأعمال، نمكّن الشركات من تبنّي التحول الرقمي وتحقيق نمو مستدام.",
        valuesEyebrow: "ما يوجّهنا",
        valuesTitle: "قيمنا الأساسية",
        valuesSubtitle:
          "ستة مبادئ تشكّل طريقة تصميم وهندسة ودعم منصة iDesignOne.",
        values: [
          {
            title: "وضوح تشغيلي",
            desc: "تصميم واجهات تساعد الفرق على اتخاذ القرار بسرعة مع رؤية دقيقة ومباشرة عبر كل سير عمل.",
          },
          {
            title: "مرونة معيارية",
            desc: "دعم متاجر التجزئة الفردية والمؤسسات متعددة الفروع بخطط ووحدات تناسب الاحتياجات الفعلية.",
          },
          {
            title: "هندسة موثوقة",
            desc: "التركيز على الاستقرار والبنية النظيفة وسهولة الصيانة على المدى الطويل في كل إصدار.",
          },
          {
            title: "بساطة يومية",
            desc: "تقديم قدرات ERP ونقاط بيع قوية بأسلوب بديهي يسهّل على الفرق اعتماد المنصة بثقة.",
          },
          {
            title: "تحكم منظم",
            desc: "حماية العمليات التجارية من خلال أدوار وصلاحيات واضحة وإجراءات قابلة للتتبع بين الأقسام.",
          },
          {
            title: "نمو مترابط",
            desc: "ربط المبيعات والمخزون والموردين والمالية معاً لتتمكن الشركات من التوسع على أساس موحد.",
          },
        ],
        whyEyebrow: "لماذا iDesignOne",
        whyTitle: "منصة واحدة لكل سير عمل أساسي",
        whySubtitle:
          "مبنية حول المتطلبات العملية لإدارة المتاجر والمستودعات وفرق المالية معاً.",
        whyItems: [
          {
            title: "نظام ERP وPOS موحد",
            desc: "تعمل نقاط البيع والفواتير وعروض الأسعار والمشتريات والمخزون والمحاسبة بسلاسة في نظام واحد.",
          },
          {
            title: "جاهزية متعددة الفروع",
            desc: "أدر المنتجات وتحويلات المخزون والمستخدمين وتقارير الفروع من مساحة عمل مركزية.",
          },
          {
            title: "صلاحيات مبنية على الأدوار",
            desc: "امنح صلاحيات واضحة حسب الدور ليصل أمناء الصندوق والمديرون والمحاسبون إلى ما يحتاجونه فقط.",
          },
          {
            title: "ثنائية اللغة عربي / إنجليزي",
            desc: "اعمل بسلاسة باللغتين العربية والإنجليزية مع دعم أصيل لاتجاه العرض من اليمين إلى اليسار.",
          },
        ],
        ctaTitle: "هل أنت مستعد لمشاهدة iDesignOne عملياً؟",
        ctaSubtitle:
          "احجز عرضاً مخصصاً مع فريقنا أو تواصل معنا للإجابة عن استفساراتك حول ملاءمة المنصة لأعمالك.",
        ctaDemo: "احجز عرضاً توضيحياً",
        ctaContact: "تواصل مع المبيعات",
      },
      demo: {
        title: "احجز عرضاً توضيحياً",
        subtitle:
          "شاهد iDesignOne عملياً. أخبرنا عن أعمالك وسيجهز فريقنا عرضاً مخصصاً لك.",
        form: {
          name: "الاسم الكامل",
          email: "البريد الإلكتروني للعمل",
          company: "اسم الشركة",
          branches: "عدد الفروع",
          notes: "ما الوحدات التي تهمك أكثر؟",
          submit: "اطلب العرض التوضيحي",
          submitting: "جارٍ الإرسال...",
          errorFallback: "تعذر إرسال طلبك. يرجى المحاولة مرة أخرى.",
          rateLimited: "تم إرسال طلبات كثيرة. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.",
          successTitle: "تم استلام طلبك",
          successDesc:
            "شكراً لاهتمامك بمنصة iDesignOne. سيتواصل معك فريقنا قريباً لتحديد الموعد.",
        },
      },
      contact: {
        title: "تواصل معنا",
        subtitle:
          "هل لديك أسئلة حول الأسعار أو التشغيل أو متطلبات المؤسسات؟ نحن هنا للمساعدة.",
        form: {
          name: "الاسم الكامل",
          email: "البريد الإلكتروني",
          subject: "الموضوع",
          message: "الرسالة",
          submit: "إرسال الرسالة",
          submitting: "جارٍ الإرسال...",
          errorFallback: "تعذر إرسال رسالتك. يرجى المحاولة مرة أخرى.",
          rateLimited: "تم إرسال طلبات كثيرة. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.",
          successTitle: "تم إرسال الرسالة",
          successDesc:
            "شكراً لتواصلك مع iDesignOne. سيرد عليك أحد ممثلينا قريباً.",
        },
      },
      support: {
        badge: "مركز المساعدة",
        title: "كيف يمكننا مساعدتك؟",
        subtitle:
          "ابحث عن إجابات سريعة، أو ادخل إلى مساحة عمل iDesignOne، أو تواصل مع فريقنا للمساعدة الفنية والتدريب والفوترة.",
        searchPlaceholder: "ابحث في الأسئلة الشائعة (مثل: تسجيل الدخول، الفروع، الفوترة)...",
        clearSearch: "مسح",
        noResultsTitle: "لم يتم العثور على أسئلة مطابقة",
        noResultsDesc:
          "جرّب كلمة بحث أخرى أو تواصل معنا مباشرة عبر support@idesignone.com.",
        cardsEyebrow: "قنوات الدعم",
        cardsTitle: "انتقل إلى المكان المناسب بسرعة",
        cards: [
          {
            title: "تسجيل دخول العملاء",
            desc: "ادخل إلى مساحة عمل نقاط البيع ونظام ERP عبر pos.idesignone.com.",
            action: "الانتقال لتسجيل الدخول",
            href: "https://pos.idesignone.com/",
          },
          {
            title: "الدعم الفني",
            desc: "راسل support@idesignone.com للمساعدة في الإعداد أو الوصول أو حل المشكلات.",
            action: "مراسلة الدعم",
            href: "mailto:support@idesignone.com",
          },
          {
            title: "التدريب والإعداد",
            desc: "احجز جلسة تعريفية أو تدريبية مخصصة لفرق المتاجر والفروع.",
            action: "احجز جلسة",
            href: "/book-a-demo",
          },
          {
            title: "الفوترة والخطط",
            desc: "استعرض مزايا الخطط وحدود المستخدمين والفروع أو استفسر عن تعديل الاشتراك.",
            action: "عرض الخطط",
            href: "/pricing",
          },
        ],
        faqEyebrow: "الأسئلة الشائعة",
        faqTitle: "الأسئلة والأجوبة المتكررة",
        faqSubtitle: "إرشادات سريعة للوصول إلى منصة iDesignOne واستخدامها.",
        faqs: [
          {
            question: "كيف أسجّل الدخول إلى مساحة عمل iDesignOne؟",
            answer:
              "انتقل إلى pos.idesignone.com وسجّل الدخول باستخدام البريد الإلكتروني وكلمة المرور المسجّلة. إذا واجهت مشكلة في الوصول إلى حسابك، راسل support@idesignone.com.",
          },
          {
            question: "هل تدعم منصة iDesignOne اللغتين العربية والإنجليزية؟",
            answer:
              "نعم، تدعم منصة iDesignOne اللغتين العربية والإنجليزية مع دعم أصيل لاتجاه العرض من اليمين إلى اليسار (RTL) عبر المنصة.",
          },
          {
            question: "كيف أضيف مستخدمين أو أدير صلاحيات الفروع؟",
            answer:
              "يمكن للمسؤولين دعوة أعضاء الفريق وتعيين الأدوار والصلاحيات من أقسام المستخدمين والدعوات والأدوار والصلاحيات داخل لوحة التحكم وفق حدود الخطة المختارة.",
          },
          {
            question: "هل يمكنني إدارة عدة فروع من حساب واحد؟",
            answer:
              "نعم، يتيح لك دعم الفروع المتعددة تنظيم الفروع وإدارة تحويلات المخزون واستعراض تقارير كل فرع من لوحة تحكم مركزية واحدة حسب خطتك.",
          },
          {
            question: "كيف أطلب جلسة إعداد أو تدريب للفريق؟",
            answer:
              "استخدم صفحة احجز عرضاً توضيحياً لطلب جلسة تدريبية أو تعريفية مخصصة، أو راسل support@idesignone.com للتنسيق مع فريقنا.",
          },
          {
            question: "أين يمكنني مراجعة الأسعار أو حدود الخطط أو استفسارات الفوترة؟",
            answer:
              "انتقل إلى صفحة الأسعار لمقارنة خطط Basic وBusiness وPro. ولاستفسارات الفوترة أو تعديل الخطة، تواصل معنا عبر support@idesignone.com أو صفحة التواصل.",
          },
        ],
        ctaTitle: "هل ما زلت بحاجة إلى مساعدة؟",
        ctaSubtitle:
          "راسلنا عبر support@idesignone.com أو استخدم نموذج التواصل وسيتواصل معك فريقنا.",
        ctaEmail: "مراسلة support@idesignone.com",
        ctaContact: "تواصل معنا",
      },
      privacy: {
        title: "سياسة الخصوصية",
        updated: "آخر تحديث: ديسمبر 2026",
        sections: [
          {
            heading: "1. المعلومات التي نجمعها",
            body: "عند إرسال نموذج طلب عرض توضيحي أو تواصل عبر idesignone.com، نجمع بيانات الاتصال التي تقدمها مثل الاسم والبريد الإلكتروني واسم الشركة والرسالة للرد على طلبك فقط.",
          },
          {
            heading: "2. كيفية استخدام المعلومات",
            body: "نستخدم المعلومات المقدمة لتنسيق العروض التوضيحية والرد على الاستفسارات وتقديم الدعم المطلوب. لا نبيع أو نؤجر بياناتك لأي طرف ثالث.",
          },
          {
            heading: "3. أمان البيانات والاحتفاظ بها",
            body: "نطبق تدابير تقنية وتنظيمية مناسبة لحماية معلوماتك والاحتفاظ بها فقط للمدة اللازمة لتحقيق الغرض الذي جُمعت من أجله.",
          },
          {
            heading: "4. التواصل",
            body: "للاستفسارات المتعلقة بالخصوصية، يرجى مراسلتنا عبر support@idesignone.com.",
          },
        ],
      },
      terms: {
        title: "شروط الخدمة",
        updated: "آخر تحديث: ديسمبر 2026",
        sections: [
          {
            heading: "1. قبول الشروط",
            body: "باستخدامك لموقع idesignone.com، فإنك توافق على الالتزام بشروط الخدمة هذه وجميع القوانين واللوائح المعمول بها.",
          },
          {
            heading: "2. الوصول إلى المنصة",
            body: "يخضع الوصول إلى منصة iDesignOne (بما في ذلك pos.idesignone.com) لاتفاقية الاشتراك المبرمة بين مؤسستك وiDesign Shopping.",
          },
          {
            heading: "3. الملكية الفكرية",
            body: "جميع المحتويات والعلامات التجارية والشعارات والبرمجيات المرتبطة بـ iDesignOne مملوكة لـ iDesign Shopping ولا يجوز نسخها دون إذن.",
          },
          {
            heading: "4. التواصل",
            body: "للاستفسارات حول هذه الشروط، يرجى مراسلتنا عبر support@idesignone.com.",
          },
        ],
      },
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)["en"];
