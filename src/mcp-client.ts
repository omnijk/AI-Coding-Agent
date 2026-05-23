import { createMCPClient } from '@ai-sdk/mcp';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import path from 'node:path';

// const uvxBinDir = process.platform === 'win32' ? path.join(process.env.USERPROFILE ?? '', '.local', 'bin') : null;

// if (uvxBinDir && !process.env.PATH?.split(path.delimiter).includes(uvxBinDir)) {
//   process.env.PATH = `${uvxBinDir}${path.delimiter}${process.env.PATH ?? ''}`;
// }

export const mcpClient = await createMCPClient({
  transport: new StdioClientTransport({
    // command: process.platform === 'win32' ? 'uvx.exe' : 'uvx',
    command: 'uvx',
    args: ['mcp-server-git'],
  }),
});