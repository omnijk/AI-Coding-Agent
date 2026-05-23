import { TextInput } from "@inkjs/ui";
import {
  convertToModelMessages,
  createIdGenerator,
  readUIMessageStream,
  type UIMessage,
} from "ai";
import { Box } from "ink";
import { useReducer } from "react";
import { agentService } from "../services/agent.service.ts";
import { uiStore } from "./ui.store.ts";

export function UserInput() {
  // 此处可以强制重新渲染
  const [key, forceUpdate] = useReducer((p) => p + 1, 0);

  async function handleSubmit(value: string) {
    // 用户提交事件的处理
    forceUpdate();
    try {
      uiStore.isThinking = true;

      const userMessage: UIMessage = {
        // 创建一个随机ID
        id: crypto.randomUUID(),
        role: "user",
        parts: [{ type: "text", text: value }],
      };

      uiStore.messages.push(userMessage);

      const result = await agentService.generateStream(
        await convertToModelMessages(uiStore.messages),
      );

      const uiMessageStream = readUIMessageStream({
        stream: result.toUIMessageStream({
          generateMessageId: createIdGenerator({ prefix: "agent", size: 16 }),
        }),
      });

      for await (const uiMessage of uiMessageStream) {
        const index = uiStore.messages.findIndex((m) => m.id === uiMessage.id);
        if (index > -1) {
          uiStore.messages[index] = uiMessage;
        } else {
          uiStore.messages.push(uiMessage);
        }
      }

      // token用量使用计算之后的真实数据，而非假数据
      const {totalTokens} = await result.totalUsage;
      uiStore.totalUsedTokens = totalTokens??0;
    } finally {
      uiStore.isThinking = false;
    }

    // await result.totalUsage
  }

  // 设置圆角边框+边框颜色+水平和垂直的内边距
  return (
    <Box
      borderStyle={"round"}
      borderColor={"redBright"}
      paddingX={2}
      paddingY={1}
    >
      <TextInput
        key={key}
        placeholder="Ask AI to do something..."
        onSubmit={handleSubmit}
      />
    </Box>
  );
}
