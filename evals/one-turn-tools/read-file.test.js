import assert from "node:assert";
import { describe, it } from "node:test";
import { stepCountIs, ToolLoopAgent } from "ai";
import { ollamaQwen3_4b_instruct_q4_KM } from "../../src/models.js";
import { tools } from "../../src/tools/index.js";
import { readFileToolInputSchema } from "../../src/tools/read-file.tool.js";
const agent = new ToolLoopAgent({
    model: ollamaQwen3_4b_instruct_q4_KM,
    // 对话的轮数
    stopWhen: stepCountIs(1),
    tools,
});
describe("Read file tool", () => {
    it("should call", async () => {
        // 3A
        // Arrange准备工作
        const prompt = "read package.json";
        // Act
        const { toolCalls } = await agent.generate({ prompt });
        // Assert
        assert.doesNotThrow(() => readFileToolInputSchema.parse(toolCalls[0]?.input));
        assert.ok(toolCalls.length > 0);
        assert.ok(toolCalls[0]?.toolName.includes("read_file"));
    });
});
// const readFileToolInputSchema = z.object({
// 读取某个路径的文件信息
//   path: z.string().describe("The path to the file to read"),
//   reason: z.string().describe("Brief explanation for the usage"),
// });
// export const readFileTool = tool({
//   description:
//     "Access and read the contents of a file at the specified path. Use this to examine file contents.",
//   inputSchema: readFileToolInputSchema,
//   execute() {},
// });
//# sourceMappingURL=read-file.test.js.map