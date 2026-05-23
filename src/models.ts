import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import type { LanguageModel } from "ai";
import { ollama } from "ollama-ai-provider-v2";

// 导出时注意名称符合规范
export const ollamaQwen3_4b_instruct_q4_KM: LanguageModel = ollama(
  "qwen3:4b-instruct-2507-q8_0",
);

const zhipuProvider = createOpenAICompatible({
  name:'zhipu',
  baseURL:'https://open.bigmodel.cn/api/coding/pass/v4',
  apiKey:process.env.ZHIPU_API_KEY as string
})

// 使用线上的大模型
export const zhipuGLMModel:LanguageModel = zhipuProvider("glm-4-flash")