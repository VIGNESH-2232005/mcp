/**
 * System Info Tool
 * Returns OS and platform information
 */

import os from "os";
import { Tool, ToolResult, ToolHandler } from "../types/index.js";

export const systemInfoTool: Tool = {
  name: "system_info",
  description: "Returns system information including OS type, platform, architecture, and uptime.",
  inputSchema: {
    type: "object",
    properties: {},
    required: [],
  },
};

export const systemInfoHandler: ToolHandler = async (): Promise<ToolResult> => {
  const systemInfo = {
    platform: os.platform(),
    arch: os.arch(),
    osType: os.type(),
    osRelease: os.release(),
    uptime: os.uptime(),
    cpuCount: os.cpus().length,
    totalMemory: os.totalmem(),
    freeMemory: os.freemem(),
    hostname: os.hostname(),
  };

  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(systemInfo, null, 2),
      },
    ],
  };
};
