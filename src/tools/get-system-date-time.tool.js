import { tool } from "ai";
import z from "zod";
import { agentService } from "../services/agent.service.js";
export const getSystemDateTimeToolSchema = z.object();
export const getSystemDateTimeTool = tool({
    description: "返回系统当前事件，用于提供给用户当前时间",
    inputSchema: getSystemDateTimeToolSchema,
    // 定义实际执行函数
    async execute() {
        // 得到一个布尔类型，代表是否允许调用工具的结果
        const approved = await agentService.requestTool({ toolName: 'getSystemDateTime' });
        if (approved) {
            return new Date().toLocaleString();
        }
        else {
            return `Error: User rejected this tool call.`;
        }
    },
});
//# sourceMappingURL=get-system-date-time.tool.js.map