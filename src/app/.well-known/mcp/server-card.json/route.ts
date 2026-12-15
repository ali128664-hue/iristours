import { mcpCard } from "@/lib/agent/mcp-server";

export const dynamic = "force-static";

export function GET() {
  return mcpCard();
}
