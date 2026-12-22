"use client";
import { useEffect } from "react";
import { tools, toolResult } from "@/lib/agent-content";
type Context = { registerTool: (tool: object, options?: { signal: AbortSignal }) => void | Promise<void>; unregisterTool?: (name: string) => void };
export function WebMCP() {
 useEffect(() => {
  const modern = (window as Window & { toolManager?: Context }).toolManager;
  const documentContext = (document as Document & { modelContext?: Context }).modelContext;
  const legacy = (navigator as Navigator & { modelContext?: Context }).modelContext;
  const context = [modern, documentContext, legacy].find(candidate => typeof candidate?.registerTool === "function");
  if (!context) return;
  const controller = new AbortController();
  const registered: string[] = [];
  for (const tool of tools) {
   const execute = async () => modern === context ? JSON.stringify(toolResult(tool.name)) : toolResult(tool.name);
   const definition = modern === context ? { name: tool.name, execute, naturalLanguageProperties: { description: tool.description, inputSchema: tool.inputSchema, annotations: { readOnlyHint: true } } } : { ...tool, execute };
   try {
    const pending = context.registerTool(definition, modern === context ? { signal: controller.signal } : undefined);
    if (pending) void pending.then(() => { if (controller.signal.aborted) context.unregisterTool?.(tool.name); else registered.push(tool.name); }).catch(() => {});
    else registered.push(tool.name);
   } catch { /* Experimental API failures must not interrupt the site. */ }
  }
  return () => { controller.abort(); registered.forEach(name => { try { context.unregisterTool?.(name); } catch { /* Already removed. */ } }); };
 }, []);
 return null;
}
