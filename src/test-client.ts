/**
 * Simple test client for the MCP server
 * This demonstrates how to communicate with the MCP server via stdin/stdout
 */

import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const serverPath = path.join(__dirname, "..", "..", "dist", "mcp", "server.js");

const server = spawn("node", [serverPath], {
  cwd: path.join(__dirname, "..", ".."),
});

let output = "";

server.stdout.on("data", (data) => {
  const response = data.toString().trim();
  if (response) {
    console.log("Server Response:", response);
    output += response;
  }
});

server.stderr.on("data", (data) => {
  console.error("Server Log:", data.toString());
});

server.on("error", (error) => {
  console.error("Server Error:", error);
});

// Test 1: List tools
console.log("\n=== Test 1: List Tools ===");
server.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }) + "\n");

// Test 2: Call ping
setTimeout(() => {
  console.log("\n=== Test 2: Call Ping ===");
  server.stdin.write(
    JSON.stringify({
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: { name: "ping" },
    }) + "\n"
  );
}, 500);

// Test 3: Call system_info
setTimeout(() => {
  console.log("\n=== Test 3: Call System Info ===");
  server.stdin.write(
    JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "system_info" },
    }) + "\n"
  );
}, 1000);

// Exit after tests
setTimeout(() => {
  console.log("\n=== Tests Complete ===");
  server.stdin.end();
  process.exit(0);
}, 2000);
