import assert from "node:assert";
import { describe, it } from "node:test";
import { stepCountIs, ToolLoopAgent } from "ai";
import { ollamaQwen3_4b_instruct_q4_KM } from "../../src/models.js";
import { tools } from "../../src/tools/index.js";
import { readFileToolInputSchema } from "../../src/tools/read-file.tool.js";
const agent = new ToolLoopAgent({
    model: ollamaQwen3_4b_instruct_q4_KM,
    stopWhen: stepCountIs(1),
    tools,
});
describe("Write file tool", () => {
    it("should call", async () => {
        // 3A
        // Arrange准备工作
        const prompt = "创建hello.txt文件，内容是'Hello World'";
        // Act执行
        const { toolCalls } = await agent.generate({ prompt });
        // Assert断言结果
        // console.log(toolCalls)
        assert.doesNotThrow(() => readFileToolInputSchema.parse(toolCalls[0]?.input));
        assert.ok(toolCalls.length > 0);
        assert.ok(toolCalls[0]?.toolName.includes("write_file"));
    });
});
//# sourceMappingURL=write-file.test.js.map