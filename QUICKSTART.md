# Quick Start Guide

## Setup & Build (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Build TypeScript
npm run build

# 3. Start the MCP server
npm start
```

The server will wait for JSON-RPC 2.0 requests on stdin.

## Test the Server

In another terminal, send a request:

```bash
# List available tools
echo '{"jsonrpc": "2.0", "id": 1, "method": "tools/list"}' | node dist/mcp/server.js

# Call the ping tool
echo '{"jsonrpc": "2.0", "id": 2, "method": "tools/call", "params": {"name": "ping"}}' | node dist/mcp/server.js

# Call system_info tool
echo '{"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": "system_info"}}' | node dist/mcp/server.js
```

## Register with Claude Desktop

1. Find your Claude Desktop config file:
   - **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
   - **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
   - **Linux**: `~/.config/Claude/claude_desktop_config.json`

2. Add this server entry (use absolute path):

```json
{
  "mcpServers": {
    "example-mcp-server": {
      "command": "node",
      "args": ["C:\\absolute\\path\\to\\dist\\mcp\\server.js"],
      "env": {}
    }
  }
}
```

3. Restart Claude Desktop

4. Claude will now have access to `ping` and `system_info` tools!

## Project Layout

```
project-root/
├── src/
│   ├── mcp/
│   │   └── server.ts          ← Main MCP server
│   ├── tools/
│   │   ├── ping.ts            ← Ping tool
│   │   ├── system-info.ts     ← System info tool
│   │   └── registry.ts        ← Tool registry
│   ├── types/
│   │   └── index.ts           ← Type definitions
│   └── test-client.ts         ← Test client (optional)
├── dist/                      ← Compiled JS (after npm run build)
├── package.json
├── tsconfig.json
├── mcp.json                   ← Claude Desktop manifest
└── README.md
```

## Adding Your Own Tools

1. Create a new tool file in `src/tools/my-tool.ts`
2. Define the tool and handler
3. Register it in `src/tools/registry.ts`
4. Run `npm run build` and restart

See README.md for detailed instructions.

## Troubleshooting

**Q: "Tool not found" error**
- A: Rebuild with `npm run build` and restart the server

**Q: Server won't start**
- A: Check Node.js is installed (`node --version`)
- A: Ensure dependencies are installed (`npm install`)

**Q: Tools not appearing in Claude**
- A: Use absolute path in claude_desktop_config.json
- A: Restart Claude Desktop after config changes

**Q: Port conflicts**
- A: This uses stdio, not a port - no conflicts!

## Next Steps

- Edit `src/tools/` to add more tools
- Modify `src/mcp/server.ts` to add new JSON-RPC methods
- Check `README.md` for full documentation
