import { createFileRoute } from "@tanstack/react-router";

/**
 * .well-known/mcp.json — the MCP server manifest at the standard path.
 * Mirrors the manifest served at apex-infrastructure.com/.well-known/mcp.json:
 * the same verified public stdio server (npm apex-psi-mcp, MCP Registry
 * io.github.kawal393/apex-psi-mcp). No canonical hosted MCP endpoint URL is
 * established in the public record, so none is published here.
 */
const MANIFEST = {
  mcpServers: {
    "apex-psi": {
      args: ["-y", "apex-psi-mcp"],
      command: "npx",
      package: "apex-psi-mcp",
      registryId: "io.github.kawal393/apex-psi-mcp",
      setup: "https://apex-infrastructure.com/mcp",
      tools: 13,
      transport: "stdio",
      version: "1.4.0",
    },
  },
  notes:
    "The stdio server above is the verified public route (npm registry and the MCP Registry listing under io.github.kawal393/apex-psi-mcp). No canonical hosted MCP endpoint URL is established in the public record, so none is published here.",
};

export const Route = createFileRoute("/.well-known/mcp.json")({
  server: {
    handlers: {
      GET: () =>
        new Response(JSON.stringify(MANIFEST, null, 2), {
          headers: {
            "content-type": "application/json; charset=utf-8",
            "access-control-allow-origin": "*",
            "cache-control": "public, max-age=600",
          },
        }),
    },
  },
});
