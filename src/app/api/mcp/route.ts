import { tools, toolResult } from "@/lib/agent-content";
import { siteConfig } from "@/config/site";
const protocolVersion = "2025-06-18";
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
const object = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);
function forbidden(request: Request) {
 const origin = request.headers.get("origin");
 return !!origin && origin !== siteConfig.domain && origin !== new URL(request.url).origin;
}
export async function POST(request: Request) {
 if (forbidden(request)) return new Response(null, { status: 403, headers });
 if (request.headers.get("mcp-protocol-version") && request.headers.get("mcp-protocol-version") !== protocolVersion) return new Response(null, { status: 400, headers });
 if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return new Response(null, { status: 415, headers });
 const accept = request.headers.get("accept") ?? "";
 if (!accept.includes("application/json") || !accept.includes("text/event-stream")) return new Response(null, { status: 406, headers });
 const error = (id: unknown, code: number, message: string, status = 200) => Response.json({ jsonrpc: "2.0", id: id ?? null, error: { code, message } }, { status, headers });
 let body: unknown;
 try { body = await request.json(); } catch { return error(null, -32700, "Parse error", 400); }
 if (!object(body) || body.jsonrpc !== "2.0" || typeof body.method !== "string" || (body.id !== undefined && typeof body.id !== "string" && typeof body.id !== "number") || (body.params !== undefined && !object(body.params))) return error(null, -32600, "Invalid request", 400);
 if (body.id === undefined) return new Response(null, { status: 202, headers });
 const params = body.params as Record<string, unknown> | undefined;
 let result;
 switch (body.method) {
 case "initialize":
 if (!params || typeof params.protocolVersion !== "string" || !object(params.capabilities) || !object(params.clientInfo)) return error(body.id, -32602, "Invalid initialization parameters");
 result = { protocolVersion, capabilities: { tools: { listChanged: false } }, serverInfo: { name: "com.idesignone/public", version: "1.0.0" } }; break;
 case "ping": result = {}; break;
 case "tools/list": result = { tools }; break;
 case "tools/call":
 if (!params || typeof params.name !== "string" || (params.arguments !== undefined && (!object(params.arguments) || Object.keys(params.arguments).length))) return error(body.id, -32602, "Invalid parameters");
 try { result = toolResult(params.name); } catch { return error(body.id, -32602, "Unknown tool"); } break;
 default: return error(body.id, -32601, "Method not found");
 }
 return Response.json({ jsonrpc: "2.0", id: body.id, result }, { headers });
}
export function GET(request: Request) { return new Response(null, { status: forbidden(request) ? 403 : 405, headers: { ...headers, Allow: "POST" } }); }
