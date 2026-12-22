import { pages, structuredData } from "@/lib/agent-content";
export const metadata = { title: pages["/about"][0], description: pages["/about"][1], openGraph: { title: pages["/about"][0], description: pages["/about"][1], url: "/about" }, alternates: { canonical: "/about" } };
export default function AgentLayout({ children }: { children: React.ReactNode }) { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData("/about")).replace(/</g, "\\u003c") }} />{children}</>; }
