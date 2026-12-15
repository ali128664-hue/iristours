import { SITE_URL } from "@/lib/site";
import { publicTools, runPublicTool } from "./public-tools";

// Stateless Streamable HTTP, JSON response mode. No sessions, SSE, or write tools.
const protocolVersion = "2025-11-25";
const supported = [protocolVersion, "2025-06-18"];
const serverInfo = { name: "iris-tours-public", title: "Iris Tours Public Information", version: "1.0.0" };
const capabilities = { tools: {} };
const instructions = "Public service and contact links only. No availability checks, bookings, payments or messages.";
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
const maxBody = 16 * 1024;
type Id = string | number | null;

function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

function error(id: Id, code: number, message: string, status = 200) {
  return Response.json({ jsonrpc: "2.0", id, error: { code, message } }, { status, headers });
}
function success(id: Id, result: object) {
  return Response.json({ jsonrpc: "2.0", id, result }, { headers });
}
function allowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return origin === null || origin === SITE_URL || origin === "https://www.iristours.net";
}
export function mcpGet(request: Request) {
  if (!allowedOrigin(request)) return error(null, -32600, "Forbidden origin", 403);
  return new Response(null, { status: 405, headers: { ...headers, Allow: "POST" } });
}
export async function mcpPost(request: Request) {
  if (!allowedOrigin(request)) return error(null, -32600, "Forbidden origin", 403);
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return error(null, -32600, "Expected application/json", 415);
  }
  const version = request.headers.get("mcp-protocol-version");
  if (version && !supported.includes(version)) return error(null, -32600, "Unsupported MCP protocol version", 400);
  if (Number(request.headers.get("content-length")) > maxBody) return error(null, -32600, "Request too large", 413);
  const reader = request.body?.getReader();
  if (!reader) return error(null, -32700, "Missing request body", 400);

  let body: unknown;
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let text = "";
    let length = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBody) {
        void reader.cancel().catch(() => {});
        return error(null, -32600, "Request too large", 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    body = JSON.parse(text + decoder.decode());
  } catch {
    return error(null, -32700, "Invalid JSON", 400);
  }

  const message = record(body);
  const candidate = message?.id;
  const id = typeof candidate === "number" || typeof candidate === "string" ? candidate : null;
  if (message?.jsonrpc !== "2.0" || typeof message.method !== "string" || ("id" in message && id === null)) {
    return error(id, -32600, "Invalid request", 400);
  }
  const params = message.params === undefined ? {} : record(message.params);
  if (id === null) return new Response(null, { status: 202, headers });
  if (!params) return error(id, -32602, "Invalid parameters");

  switch (message.method) {
    case "initialize":
      if (typeof params.protocolVersion !== "string") return error(id, -32602, "Specify a protocol version.");
      return success(id, {
        protocolVersion: supported.includes(params.protocolVersion) ? params.protocolVersion : protocolVersion,
        capabilities, serverInfo, instructions,
      });
    case "ping":
      return success(id, {});
    case "tools/list":
      return success(id, { tools: publicTools });
    case "tools/call":
      if (typeof params.name !== "string" || !publicTools.some((tool) => tool.name === params.name)) {
        return error(id, -32602, "Unknown tool.");
      }
      try { return success(id, runPublicTool(params.name, params.arguments)); }
      catch { return error(id, -32602, "This tool takes no arguments."); }
    default:
      return error(id, -32601, "Method not found.");
  }
}
export function mcpCard() {
  return Response.json({
    version: "1.0",
    protocolVersion,
    serverInfo,
    description: instructions,
    transport: { type: "streamable-http", endpoint: `${SITE_URL}/mcp` },
    capabilities,
    tools: publicTools,
  }, {
    headers: {
      "Cache-Control": "public, max-age=3600",
      "Access-Control-Allow-Origin": "*",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
