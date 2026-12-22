import { pages, structuredData } from "@/lib/agent-content";
export const metadata = { title: pages["/contact"][0], description: pages["/contact"][1], openGraph: { title: pages["/contact"][0], description: pages["/contact"][1], url: "/contact" }, alternates: { canonical: "/contact" } };
export default function AgentLayout({ children }: { children: React.ReactNode }) { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData("/contact")).replace(/</g, "\\u003c") }} />{children}</>; }
