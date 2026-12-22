import { pages, structuredData } from "@/lib/agent-content";
export const metadata = { title: pages["/"][0], description: pages["/"][1], openGraph: { title: pages["/"][0], description: pages["/"][1], url: "/" }, alternates: { canonical: "/" } };
import { HomeContent } from "@/components/home-content";

export default function HomePage() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData("/")).replace(/</g, "\\u003c") }} /><HomeContent /></>;
}
