"use client";

import { useEffect } from "react";
import { publicTools, runPublicTool } from "@/lib/agent/public-tools";

type Tool = (typeof publicTools)[number] & {
  execute: (input?: unknown, context?: { signal?: AbortSignal }) => ReturnType<typeof runPublicTool>;
};
type ModelContext = {
  registerTool?: (tool: Tool, options?: { signal: AbortSignal }) => void | Promise<unknown>;
  unregisterTool?: (name: string) => void;
};

export function WebMcpTools() {
  useEffect(() => {
    const current = (document as Document & { modelContext?: ModelContext }).modelContext;
    const model = current ?? (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!model?.registerTool) return;
    const controller = new AbortController();
    const registered: string[] = [];
    for (const tool of publicTools) {
      try {
        const registration = model.registerTool({
          ...tool,
          execute: (input, context) => {
            context?.signal?.throwIfAborted();
            return runPublicTool(tool.name, input);
          },
        }, { signal: controller.signal });
        registered.push(tool.name);
        void Promise.resolve(registration).catch(() => { /* Unsupported browser API version. */ });
      } catch { /* Registration is unavailable in this browser context. */ }
    }
    return () => {
      controller.abort();
      if (!current) for (const name of registered) {
        try { model.unregisterTool?.(name); } catch { /* Older API may have cleaned up. */ }
      }
    };
  }, []);
  return null;
}
