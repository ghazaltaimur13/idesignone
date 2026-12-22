import { pages, structuredData } from "@/lib/agent-content";
export const metadata = { title: pages["/terms"][0], description: pages["/terms"][1], openGraph: { title: pages["/terms"][0], description: pages["/terms"][1], url: "/terms" }, alternates: { canonical: "/terms" } };
export default function AgentLayout({ children }: { children: React.ReactNode }) { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData("/terms")).replace(/</g, "\\u003c") }} />{children}</>; }
