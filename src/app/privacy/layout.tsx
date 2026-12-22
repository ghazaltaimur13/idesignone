import { pages, structuredData } from "@/lib/agent-content";
export const metadata = { title: pages["/privacy"][0], description: pages["/privacy"][1], openGraph: { title: pages["/privacy"][0], description: pages["/privacy"][1], url: "/privacy" }, alternates: { canonical: "/privacy" } };
export default function AgentLayout({ children }: { children: React.ReactNode }) { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData("/privacy")).replace(/</g, "\\u003c") }} />{children}</>; }
