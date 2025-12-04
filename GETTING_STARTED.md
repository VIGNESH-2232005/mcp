# 🚀 MCP Server - Getting Started

**Status**: ✅ **READY TO USE** - All files generated and compiled!

## ⏱️ 5-Minute Quick Start

### 1. Verify Everything is Built (Already Done ✓)

```bash
npm install   # ✓ Complete
npm run build # ✓ Complete
```

### 2. Run the Server

```bash
npm start
```

You should see:
```
MCP Server started. Waiting for requests...
```

### 3. Test It (In Another Terminal)

```bash
# Test 1: List tools
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | node dist/mcp/server.js

# Test 2: Ping
echo '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"ping"}}' | node dist/mcp/server.js

# Test 3: System Info
echo '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"system_info"}}' | node dist/mcp/server.js
```

**Done!** Your MCP server is working! 🎉

---

## 📱 Use with Claude Desktop

### 1. Find Your Claude Config File

**Windows:**
```
%APPDATA%\Claude\claude_desktop_config.json
```

**macOS:**
```
~/Library/Application Support/Claude/claude_desktop_config.json
```

**Linux:**
```
~/.config/Claude/claude_desktop_config.json
```

### 2. Add Your MCP Server

Edit the config file and add:

```json
{
  "mcpServers": {
    "example-mcp-server": {
      "command": "node",
      "args": ["C:\\Users\\HP\\Desktop\\mcp\\dist\\mcp\\server.js"],
      "env": {}
    }
  }
}
```

⚠️ **Important**: Use the **absolute path** to your `dist/mcp/server.js`

### 3. Restart Claude

Close and reopen Claude Desktop.

### 4. Use the Tools

Now in Claude, you can use:
- **ping** - Test server connection
- **system_info** - Get your system details

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **README.md** | 📖 Complete reference (~570 lines) |
| **QUICKSTART.md** | ⚡ Quick reference |
| **EXAMPLES.md** | 💡 JSON-RPC examples |
| **INDEX.md** | 📑 File index & guide |
| **PROJECT_SUMMARY.md** | ✅ Project overview |

Start with `QUICKSTART.md` for a guided walkthrough!

---

## 🛠️ What's Included

✅ **2 Sample Tools**
- `ping` → Returns "pong"
- `system_info` → OS/CPU/memory details

✅ **Complete Implementation**
- MCP server with JSON-RPC 2.0
- Tool registry system
- Error handling
- Type-safe TypeScript

✅ **Ready to Deploy**
- Compiled JavaScript (no TypeScript needed to run)
- Source maps for debugging
- Full documentation

✅ **Easy to Extend**
- Add new tools in `src/tools/`
- Register in `src/tools/registry.ts`
- Run `npm run build` → restart

---

## 🎯 Next Steps

### Option A: Test Locally
```bash
npm start
# Send JSON-RPC requests from another terminal
# See EXAMPLES.md for test commands
```

### Option B: Use with Claude
```bash
# 1. Add to claude_desktop_config.json (see above)
# 2. Restart Claude Desktop
# 3. Chat with Claude and use the tools!
```

### Option C: Add Your Own Tools
```bash
# 1. Create src/tools/my-tool.ts
# 2. Add to src/tools/registry.ts
# 3. npm run build
# 4. npm start
```

---

## 📂 Project Structure at a Glance

```
mcp/
├── src/
│   ├── mcp/server.ts          ← Main server
│   ├── tools/
│   │   ├── ping.ts            ← Ping tool
│   │   ├── system-info.ts     ← System tool
│   │   └── registry.ts        ← Tool registry
│   └── types/index.ts         ← TypeScript types
├── dist/                      ← Compiled (ready to run)
├── package.json               ← npm config
├── tsconfig.json              ← TypeScript config
├── mcp.json                   ← Claude Desktop manifest
└── [documentation files]
```

---

## ⚡ Commands Cheat Sheet

```bash
# Build
npm run build           # Compile TypeScript → JavaScript

# Run
npm start              # Start the MCP server

# Development
npm run dev            # Run with ts-node (requires dev setup)
npm install            # Install dependencies
```

---

## ❓ Common Questions

**Q: Do I need to run `npm install` or `npm run build` again?**
A: No! Both are already done. Just run `npm start`.

**Q: Where do I add new tools?**
A: Create files in `src/tools/`, then register in `src/tools/registry.ts`.

**Q: How do I send requests to the server?**
A: Use stdin with JSON-RPC 2.0 messages (see `EXAMPLES.md`).

**Q: Can I use this with other Claude products?**
A: Yes! MCP is a standard protocol. This works with Claude Desktop.

**Q: Do I need an API key?**
A: No! Stdio MCP is local-only, no external services needed.

---

## 🎓 Learning Path

1. **5 min**: Read this file
2. **10 min**: Read `QUICKSTART.md`
3. **10 min**: Try examples from `EXAMPLES.md`
4. **20 min**: Read relevant sections of `README.md`
5. **30 min**: Create your first custom tool
6. **∞**: Extend and use with Claude!

---

## ✅ Verification

Your project is ready when you see:
- ✅ `npm install` completed
- ✅ `npm run build` completed without errors
- ✅ `dist/mcp/server.js` file exists
- ✅ `npm start` shows "MCP Server started..."

**All checks passed!** 🎉

---

## 🆘 Troubleshooting

**Server won't start?**
```bash
npm install           # Reinstall dependencies
npm run build        # Rebuild TypeScript
npm start            # Try again
```

**Tools not appearing in Claude?**
- Check absolute path in `claude_desktop_config.json`
- Restart Claude Desktop
- Check server logs for errors

**Connection errors?**
- Verify `dist/mcp/server.js` exists
- Check file permissions
- Ensure Node.js is in PATH

---

**Ready?** Run `npm start` and start testing! 🚀

For detailed documentation, see the other `.md` files in this folder.
