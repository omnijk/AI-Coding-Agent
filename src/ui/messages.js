import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge, Spinner } from "@inkjs/ui";
import { Box, Text } from "ink";
import { useSnapshot } from "valtio";
import { uiStore } from "./ui.store.js";
import { Approval } from "./approval.js";
import { Markdown } from "./markdown.js";
// 用户输入的对话框，右侧部分
function UserMessage({ message }) {
    // Box组件不支持纯文本渲染，需要使用Text包裹
    return (_jsx(Box, { justifyContent: "flex-end", children: _jsxs(Box, { borderStyle: "round", borderDimColor: true, gap: 2, paddingX: 1, children: [_jsx(Text, { dimColor: true, children: message.parts
                        .filter((p) => p.type === "text")
                        .map((p) => p.text)
                        .join("") }), _jsx(Badge, { color: "redBright", children: "ME" })] }) }));
}
// AI给结果的对话框，靠左摆放
function AIMessage({ message }) {
    return (_jsxs(Box, { gap: 2, paddingX: 1, width: "80%", children: [_jsx(Badge, { color: "blueBright", children: "AI" }), _jsx(Box, { flexDirection: "column", gap: 1, children: message.parts
                    .map((p, index) => {
                    if (p.type === "text" && p.text.trim()) {
                        const isStreaming = p.state === "streaming";
                        return (_jsx(Markdown, { isStreaming: isStreaming, children: p.text }, index.toString()));
                    }
                    if ("toolCallId" in p)
                        return (_jsxs(Text, { children: [_jsxs(Text, { backgroundColor: "yellowBright", children: [p.type, "(", JSON.stringify(p.input ?? "{}"), ")"] }), _jsx(Text, { color: "yellowBright", dimColor: true, children: " => " }), _jsx(Text, { color: "yellowBright", dimColor: true, children: p.output })] }, index.toString()));
                    return null;
                })
                    .filter(Boolean) })] }));
}
// AI正在思考中的对话框
function Thinking() {
    return (_jsx(Box, { gap: 2, children: _jsx(Spinner, { label: "Thinking...", type: "point" }) }));
}
export function Messages() {
    const snap = useSnapshot(uiStore);
    const messages = snap.messages;
    return (_jsxs(Box, { flexDirection: "column", flexGrow: 1, gap: 2, children: [messages.map((message) => message.role === "user" ? (_jsx(UserMessage, { message: message }, message.id)) : message.role === "assistant" ? (_jsx(AIMessage, { message: message }, message.id)) : null), snap.isThinking && !snap.approval && _jsx(Thinking, {}), snap.approval && _jsx(Approval, {})] }));
    // thinking组件仅仅在思考过程中渲染
    // 当AI询问用户是否要可以调用工具时，也不要渲染thinking组件
    // 将询问工具对话框和AI消息的对话框放在一块，看起来更加美观
}
//# sourceMappingURL=messages.js.map