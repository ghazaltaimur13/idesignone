import { pages, structuredData } from "@/lib/agent-content";
export const metadata = { title: pages["/book-a-demo"][0], description: pages["/book-a-demo"][1], openGraph: { title: pages["/book-a-demo"][0], description: pages["/book-a-demo"][1], url: "/book-a-demo" }, alternates: { canonical: "/book-a-demo" } };
export default function AgentLayout({ children }: { children: React.ReactNode }) { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData("/book-a-demo")).replace(/</g, "\\u003c") }} />{children}</>; }
