import { siteConfig, mcpServer } from "@/config/site";

export function GET() {
  const endpoint = `${siteConfig.domain}/api/mcp`;
  return Response.json(
    {
      $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
      ...mcpServer.serverInfo,
      description: "Read-only public company, POS features, pricing and contact information.",
      websiteUrl: siteConfig.domain,
      remotes: [{
        type: "streamable-http",
        url: endpoint,
        supportedProtocolVersions: [mcpServer.protocolVersion],
      }],
      // SEP-1649 discovery fields, retained alongside the current card format.
      protocolVersion: mcpServer.protocolVersion,
      serverInfo: mcpServer.serverInfo,
      transport: { type: "streamable-http", endpoint },
      capabilities: mcpServer.capabilities,
      authentication: { required: false, schemes: [] },
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, must-revalidate",
        "X-Content-Type-Options": "nosniff",
        "Content-Type": "application/mcp-server-card+json",
        "Access-Control-Allow-Origin": "*",
      },
    },
  );
}
