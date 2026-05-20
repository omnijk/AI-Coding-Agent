import { tool } from "ai";
import z from "zod";

export const getSystemDateTimeToolSchema = z.object();

export const getSystemDateTimeTool = tool({
  description:
    "返回系统当前事件，用于提供给用户当前时间",
  inputSchema: getSystemDateTimeToolSchema,
  // 定义实际执行函数
  async execute() {
    return new Date().toLocaleString();
  },
});
