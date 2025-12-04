/**
 * Tool Registry
 * Central registry for all available MCP tools and their handlers
 */

import { Tool, ToolHandler } from "../types/index.js";
import { pingTool, pingHandler } from "./ping.js";
import { systemInfoTool, systemInfoHandler } from "./system-info.js";

interface ToolEntry {
  definition: Tool;
  handler: ToolHandler;
}

const toolRegistry: Map<string, ToolEntry> = new Map([
  [
    "ping",
    {
      definition: pingTool,
      handler: pingHandler,
    },
  ],
  [
    "system_info",
    {
      definition: systemInfoTool,
      handler: systemInfoHandler,
    },
  ],
]);

export function getAvailableTools(): Tool[] {
  return Array.from(toolRegistry.values()).map((entry) => entry.definition);
}

export function getToolHandler(name: string): ToolHandler | undefined {
  const entry = toolRegistry.get(name);
  return entry?.handler;
}

export function toolExists(name: string): boolean {
  return toolRegistry.has(name);
}
