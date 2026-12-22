import { pages, structuredData } from "@/lib/agent-content";
export const metadata = { title: pages["/solutions"][0], description: pages["/solutions"][1], openGraph: { title: pages["/solutions"][0], description: pages["/solutions"][1], url: "/solutions" }, alternates: { canonical: "/solutions" } };
export default function AgentLayout({ children }: { children: React.ReactNode }) { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData("/solutions")).replace(/</g, "\\u003c") }} />{children}</>; }
