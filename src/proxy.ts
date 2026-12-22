import { NextRequest, NextResponse } from "next/server";
import { pages, markdown } from "@/lib/agent-content";
import { siteConfig } from "@/config/site";
export function proxy(request: NextRequest) {
 const path = request.nextUrl.pathname.replace(/^\/index\.md$/, "/").replace(/\.md$/, "") || "/";
 if (request.method !== "GET" && request.method !== "HEAD") return NextResponse.next();
 if (!Object.hasOwn(pages, path)) return NextResponse.next();
 const explicit = request.nextUrl.pathname.endsWith(".md");
 const accept = request.headers.get("accept") ?? "";
 const ranges = accept.toLowerCase().split(",").map(value => { const [type, ...parameters] = value.trim().split(";"); const parameter = parameters.find(p => p.trim().startsWith("q=")); const q = parameter ? Number(parameter.trim().slice(2)) : 1; return { type, q: Number.isFinite(q) && q >= 0 && q <= 1 ? q : 0 }; });
 const quality = (type: string) => { for (const match of [type, "text/*", "*/*"]) { const range = ranges.find(r => r.type === match); if (range) return range.q; } return 0; };
 const wantsMarkdown = explicit || ranges.some(r => r.type === "text/markdown") && quality("text/markdown") > 0 && quality("text/markdown") >= quality("text/html");
 // Preserve React Server Component requests during client-side navigation.
 const response = wantsMarkdown && !request.headers.has("rsc") ? new NextResponse(request.method === "HEAD" ? null : markdown(path as keyof typeof pages), { headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate", "X-Content-Type-Options": "nosniff" } }) : NextResponse.next();
 response.headers.set("Vary", "Accept");
 response.headers.set("Link", `<${siteConfig.domain}${path === "/" ? "" : path}>; rel="canonical", ` + `<${siteConfig.domain}/llms.txt>; rel="describedby"; type="text/plain", <${siteConfig.domain}${path === "/" ? "/index" : path}.md>; rel="alternate"; type="text/markdown"`);
 return response;
}
