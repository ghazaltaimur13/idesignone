import { siteConfig } from "@/config/site";
export function GET() { return new Response(`User-agent: *\nAllow: /\nContent-Signal: search=yes, ai-input=yes, ai-train=no\n\nSitemap: ${siteConfig.domain}/sitemap.xml\n`, { headers: { "Cache-Control": "public, max-age=300, must-revalidate", "X-Content-Type-Options": "nosniff", "Content-Type": "text/plain; charset=utf-8" } }); }
