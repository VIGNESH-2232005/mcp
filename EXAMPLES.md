# MCP JSON-RPC Examples

This file contains example JSON-RPC requests and expected responses for testing the MCP server.

## Example 1: List Available Tools

**Request:**
```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/list"
}
```

**Response:**
```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "tools": [
      {
        "name": "ping",
        "description": "A simple ping tool that returns 'pong'. Used to test if the MCP server is responsive.",
        "inputSchema": {
          "type": "object",
          "properties": {},
          "required": []
        }
      },
      {
        "name": "system_info",
        "description": "Returns system information including OS type, platform, architecture, and uptime.",
        "inputSchema": {
          "type": "object",
          "properties": {},
          "required": []
        }
      }
    ]
  }
}
```

---

## Example 2: Call the Ping Tool

**Request:**
```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "ping"
  }
}
```

**Response:**
```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "pong"
      }
    ]
  }
}
```

---

## Example 3: Call the System Info Tool

**Request:**
```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "system_info"
  }
}
```

**Response:**
```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "{\n  \"platform\": \"win32\",\n  \"arch\": \"x64\",\n  \"osType\": \"Windows_NT\",\n  \"osRelease\": \"10.0.19045\",\n  \"uptime\": 12345678,\n  \"cpuCount\": 8,\n  \"totalMemory\": 17179869184,\n  \"freeMemory\": 8589934592,\n  \"hostname\": \"DESKTOP-ABC123\"\n}"
      }
    ]
  }
}
```

---

## Example 4: Error - Tool Not Found

**Request:**
```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "non_existent_tool"
  }
}
```

**Response:**
```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "error": {
    "code": -32601,
    "message": "Tool not found: non_existent_tool"
  }
}
```

---

## Example 5: Error - Unknown Method

**Request:**
```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "unknown_method"
}
```

**Response:**
```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "error": {
    "code": -32601,
    "message": "Unknown method: unknown_method"
  }
}
```

---

## Testing with Command Line

### Windows PowerShell

```powershell
# Test 1: List tools
$req = @{ jsonrpc = "2.0"; id = 1; method = "tools/list" } | ConvertTo-Json
Write-Output $req | node dist/mcp/server.js

# Test 2: Ping
$req = @{ jsonrpc = "2.0"; id = 2; method = "tools/call"; params = @{ name = "ping" } } | ConvertTo-Json
Write-Output $req | node dist/mcp/server.js

# Test 3: System Info
$req = @{ jsonrpc = "2.0"; id = 3; method = "tools/call"; params = @{ name = "system_info" } } | ConvertTo-Json
Write-Output $req | node dist/mcp/server.js
```

### Linux/macOS Bash

```bash
# Test 1: List tools
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | node dist/mcp/server.js

# Test 2: Ping
echo '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"ping"}}' | node dist/mcp/server.js

# Test 3: System Info
echo '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"system_info"}}' | node dist/mcp/server.js
```

---

## JSON-RPC Error Codes

| Code | Meaning |
|------|---------|
| -32700 | Parse error |
| -32600 | Invalid request |
| -32601 | Method not found |
| -32602 | Invalid params |
| -32603 | Internal error |

---

## Testing with Interactive Mode

To test the MCP server interactively:

```bash
# Start the server
npm start

# In another terminal, send requests line by line
# (Type each line and press Enter)
{"jsonrpc":"2.0","id":1,"method":"tools/list"}
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"ping"}}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"system_info"}}

# Press Ctrl+D (Unix) or Ctrl+C to close the server
```

---

## Note on Response Formatting

The MCP server outputs one JSON response per line. Each line contains a complete, valid JSON-RPC 2.0 response object. When processing multiple requests, you will receive one line of JSON output per input line.

Example multi-line interaction:
```
Input:   {"jsonrpc":"2.0","id":1,"method":"tools/list"}
Output:  {"jsonrpc":"2.0","id":1,"result":{"tools":[...]}}

Input:   {"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"ping"}}
Output:  {"jsonrpc":"2.0","id":2,"result":{"content":[{"type":"text","text":"pong"}]}}
```
