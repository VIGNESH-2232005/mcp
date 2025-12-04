/**
 * Ping Tool
 * A simple tool that returns "pong"
 */

import { Tool, ToolResult, ToolHandler } from "../types/index.js";

export const pingTool: Tool = {
  name: "ping",
  description: "A simple ping tool that returns 'pong'. Used to test if the MCP server is responsive.",
  inputSchema: {
    type: "object",
    properties: {},
    required: [],
  },
};

export const pingHandler: ToolHandler = async (): Promise<ToolResult> => {
  return {
    content: [
      {
        type: "text",
        text: "pong",
      },
    ],
  };
};
