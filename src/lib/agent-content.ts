import { siteConfig, pricingTiers, pricingComparisonFeatures } from "@/config/site";
export const pages = {
  "/": ["Business Management Platform", "Enterprise POS, sales, purchasing, inventory, CRM, finance, accounting, reporting, and multi-branch management by iDesign Shopping."],
  "/solutions": ["Solutions", "Manage POS, sales, purchasing, inventory, CRM and accounting with iDesignOne."],
  "/features": ["Features", "Explore iDesignOne POS, inventory, reporting and business management features."],
  "/industries": ["Industries", "Business management solutions for retail, wholesale and service businesses."],
  "/pricing": ["Pricing", "Compare Basic, Business and Pro plans for iDesignOne in AED."],
  "/about": ["About", "Learn about iDesignOne, the business management platform by iDesign Shopping."],
  "/book-a-demo": ["Book a Demo", "Request a demonstration of the iDesignOne business management platform."],
  "/contact": ["Contact", "Contact iDesignOne sales and support for business management enquiries."],
  "/support": ["Support", "Get help with iDesignOne and contact platform support."],
  "/privacy": ["Privacy Policy", "Read the iDesignOne privacy policy."],
  "/terms": ["Terms of Service", "Read the iDesignOne terms of service."],
} as const;
export const information = {
  company: { name: siteConfig.name, description: siteConfig.tagline, parentBrand: siteConfig.parentBrand, url: siteConfig.domain, logo: `${siteConfig.domain}/images/logo-full.png` },
  features: pricingComparisonFeatures,
  pricing: { currency: "AED", interval: "month", plans: pricingTiers },
  contact: { salesEmail: siteConfig.salesEmail, supportEmail: siteConfig.supportEmail, contactUrl: `${siteConfig.domain}/contact` },
};
export const tools = Object.entries(information).map(([name]) => ({ name: `get_${name}`, description: `Read public iDesignOne ${name} information`, inputSchema: { type: "object", properties: {}, additionalProperties: false }, annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } }));
export function toolResult(name: string) {
  const key = name.replace(/^get_/, "") as keyof typeof information;
  if (!name.startsWith("get_") || !Object.hasOwn(information, key)) throw new Error("Unknown tool");
  return { content: [{ type: "text", text: JSON.stringify(information[key]) }] };
}
export function markdown(path: keyof typeof pages) {
  const [title, description] = pages[path];
  return `# ${title} | ${siteConfig.name}\n\n${description}\n\nCanonical: ${siteConfig.domain}${path === "/" ? "" : path}\n\n${path === "/pricing" ? JSON.stringify(information.pricing, null, 2) : path === "/features" || path === "/solutions" || path === "/" ? pricingComparisonFeatures.map(f => `- ${f.en}`).join("\n") : ""}\n\n[Sales](mailto:${siteConfig.salesEmail}) · [Support](mailto:${siteConfig.supportEmail})\n\n[POS login](${siteConfig.loginUrl})\n\n${Object.entries(pages).map(([url, [label]]) => `- [${label}](${siteConfig.domain}${url})`).join("\n")}\n`;
}
export function structuredData(path: keyof typeof pages) {
 const url = `${siteConfig.domain}${path === "/" ? "" : path}`;
 return { "@context": "https://schema.org", "@graph": [
 { "@type": "Organization", "@id": `${siteConfig.domain}/#organization`, name: information.company.name, description: information.company.description, url: information.company.url, logo: information.company.logo, brand: { "@type": "Brand", name: siteConfig.parentBrand }, email: siteConfig.supportEmail, contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: siteConfig.salesEmail }, { "@type": "ContactPoint", contactType: "support", email: siteConfig.supportEmail }] },
 { "@type": "WebSite", "@id": `${siteConfig.domain}/#website`, url: siteConfig.domain, name: siteConfig.name, publisher: { "@id": `${siteConfig.domain}/#organization` } },
 { "@type": "WebPage", "@id": `${url}#webpage`, url, name: pages[path][0], description: pages[path][1], isPartOf: { "@id": `${siteConfig.domain}/#website` } },
 ...(["/", "/features", "/solutions", "/pricing"].includes(path) ? [{ "@type": "SoftwareApplication", name: siteConfig.name, url: siteConfig.domain, applicationCategory: "BusinessApplication", operatingSystem: "Web", featureList: pricingComparisonFeatures.map(f => f.en), offers: pricingTiers.map(p => ({ "@type": "Offer", name: p.id, price: p.monthlyPriceAed, priceCurrency: "AED", url: `${siteConfig.domain}/pricing`, priceSpecification: { "@type": "UnitPriceSpecification", price: p.monthlyPriceAed, priceCurrency: "AED", unitText: "month" } })) }] : []) ] };
}
