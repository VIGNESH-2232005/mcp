/**
 * MCP Server
 * Main MCP server implementation using stdio transport
 * Reads JSON-RPC messages from stdin and writes responses to stdout
 */

import readline from "readline";
import { getAvailableTools, toolExists, getToolHandler } from "../tools/registry.js";
import { JSONRPCRequest, JSONRPCResponse } from "../types/index.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false,
});

function sendResponse(response: JSONRPCResponse): void {
  console.log(JSON.stringify(response));
}

function sendError(id: string | number, code: number, message: string): void {
  sendResponse({
    jsonrpc: "2.0",
    id,
    error: {
      code,
      message,
    },
  });
}

async function handleListTools(id: string | number): Promise<void> {
  try {
    const tools = getAvailableTools();
    sendResponse({
      jsonrpc: "2.0",
      id,
      result: {
        tools,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    sendError(id, -32603, `Internal error: ${message}`);
  }
}

async function handleCallTool(
  id: string | number,
  toolName: string,
  args: Record<string, unknown> = {}
): Promise<void> {
  try {
    if (!toolExists(toolName)) {
      sendError(id, -32601, `Tool not found: ${toolName}`);
      return;
    }

    const handler = getToolHandler(toolName);
    if (!handler) {
      sendError(id, -32603, `Tool handler not found: ${toolName}`);
      return;
    }

    const result = await handler(args);
    sendResponse({
      jsonrpc: "2.0",
      id,
      result,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    sendError(id, -32603, `Tool execution failed: ${message}`);
  }
}

async function handleRequest(request: JSONRPCRequest): Promise<void> {
  // Validate request structure
  if (request.jsonrpc !== "2.0") {
    sendError(request.id, -32700, "Invalid JSON-RPC version");
    return;
  }

  if (typeof request.id !== "string" && typeof request.id !== "number") {
    sendError(request.id || 0, -32700, "Invalid request ID");
    return;
  }

  if (typeof request.method !== "string") {
    sendError(request.id, -32700, "Invalid method");
    return;
  }

  // Route to appropriate handler
  switch (request.method) {
    case "tools/list":
      await handleListTools(request.id);
      break;

    case "tools/call":
      {
        const toolName = (request.params?.name as string) || "";
        const args = (request.params?.arguments as Record<string, unknown>) || {};
        await handleCallTool(request.id, toolName, args);
      }
      break;

    default:
      sendError(request.id, -32601, `Unknown method: ${request.method}`);
  }
}

function main(): void {
  process.stderr.write("MCP Server started. Waiting for requests...\n");

  rl.on("line", async (line: string) => {
    try {
      const trimmedLine = line.trim();
      if (!trimmedLine) {
        return;
      }

      const request = JSON.parse(trimmedLine) as JSONRPCRequest;
      await handleRequest(request);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown parse error";
      process.stderr.write(`Error processing request: ${message}\n`);
      // Send a generic error response
      sendError(0, -32700, `Parse error: ${message}`);
    }
  });

  rl.on("close", () => {
    process.stderr.write("MCP Server shutting down.\n");
    process.exit(0);
  });

  rl.on("error", (error: Error) => {
    process.stderr.write(`Readline error: ${error.message}\n`);
    process.exit(1);
  });
}

main();
