import { jsx as _jsx } from "react/jsx-runtime";
import { TextInput } from "@inkjs/ui";
import { convertToModelMessages, createIdGenerator, readUIMessageStream, } from "ai";
import { Box } from "ink";
import { useReducer } from "react";
import { agentService } from "../services/agent.service.js";
import { uiStore } from "./ui.store.js";
export function UserInput() {
    // 此处可以强制重新渲染
    const [key, forceUpdate] = useReducer((p) => p + 1, 0);
    async function handleSubmit(value) {
        // 用户提交事件的处理
        forceUpdate();
        try {
            uiStore.isThinking = true;
            const userMessage = {
                // 创建一个随机ID
                id: crypto.randomUUID(),
                role: "user",
                parts: [{ type: "text", text: value }],
            };
            uiStore.messages.push(userMessage);
            const result = await agentService.generateStream(await convertToModelMessages(uiStore.messages));
            const uiMessageStream = readUIMessageStream({
                stream: result.toUIMessageStream({
                    generateMessageId: createIdGenerator({ prefix: "agent", size: 16 }),
                }),
            });
            for await (const uiMessage of uiMessageStream) {
                const index = uiStore.messages.findIndex((m) => m.id === uiMessage.id);
                if (index > -1) {
                    uiStore.messages[index] = uiMessage;
                }
                else {
                    uiStore.messages.push(uiMessage);
                }
            }
            // token用量使用计算之后的真实数据，而非假数据
            const { totalTokens } = await result.totalUsage;
            uiStore.totalUsedTokens = totalTokens ?? 0;
        }
        finally {
            uiStore.isThinking = false;
        }
        // await result.totalUsage
    }
    // 设置圆角边框+边框颜色+水平和垂直的内边距
    return (_jsx(Box, { borderStyle: "round", borderColor: "redBright", paddingX: 2, paddingY: 1, children: _jsx(TextInput, { placeholder: "Ask AI to do something...", onSubmit: handleSubmit }, key) }));
}
//# sourceMappingURL=user-input.js.map