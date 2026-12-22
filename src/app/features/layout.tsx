import { pages, structuredData } from "@/lib/agent-content";
export const metadata = { title: pages["/features"][0], description: pages["/features"][1], openGraph: { title: pages["/features"][0], description: pages["/features"][1], url: "/features" }, alternates: { canonical: "/features" } };
export default function AgentLayout({ children }: { children: React.ReactNode }) { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData("/features")).replace(/</g, "\\u003c") }} />{children}</>; }
