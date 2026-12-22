import { pages, structuredData } from "@/lib/agent-content";
export const metadata = { title: pages["/pricing"][0], description: pages["/pricing"][1], openGraph: { title: pages["/pricing"][0], description: pages["/pricing"][1], url: "/pricing" }, alternates: { canonical: "/pricing" } };
export default function AgentLayout({ children }: { children: React.ReactNode }) { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData("/pricing")).replace(/</g, "\\u003c") }} />{children}</>; }
