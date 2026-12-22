import { pages, structuredData } from "@/lib/agent-content";
export const metadata = { title: pages["/industries"][0], description: pages["/industries"][1], openGraph: { title: pages["/industries"][0], description: pages["/industries"][1], url: "/industries" }, alternates: { canonical: "/industries" } };
export default function AgentLayout({ children }: { children: React.ReactNode }) { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData("/industries")).replace(/</g, "\\u003c") }} />{children}</>; }
