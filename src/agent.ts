import { stepCountIs, ToolLoopAgent } from "ai";
import { ollamaQwen3_4b_instruct_q4_KM, zhipuGLMModel } from "./models.ts";
import { tools } from "./tools/index.ts";

// 工具循环，类似AI agent loop
export const agent = new ToolLoopAgent({
  // model: ollamaQwen3_4b_instruct_q4_KM,
  model: zhipuGLMModel,
  // 最多允许10论对话
  stopWhen: stepCountIs(10),
  // 参数，可看成AI回答天马行空的程度
  temperature: 0.1, 
  // 可用工具列表
  tools,
});
