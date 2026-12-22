import { pages, structuredData } from "@/lib/agent-content";
export const metadata = { title: pages["/support"][0], description: pages["/support"][1], openGraph: { title: pages["/support"][0], description: pages["/support"][1], url: "/support" }, alternates: { canonical: "/support" } };
export default function AgentLayout({ children }: { children: React.ReactNode }) { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData("/support")).replace(/</g, "\\u003c") }} />{children}</>; }
