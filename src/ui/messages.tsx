import { Badge, Spinner } from "@inkjs/ui";
import type { UIMessage } from "ai";
import { Box, Text } from "ink";
import { useSnapshot } from "valtio";
import { uiStore } from "./ui.store.ts";
import { Approval } from "./approval.tsx";
import { Markdown } from "./markdown.tsx";

// 用户输入的对话框，右侧部分
function UserMessage({ message }: { message: UIMessage }) {
  // Box组件不支持纯文本渲染，需要使用Text包裹
  return (
    <Box justifyContent="flex-end">
      <Box borderStyle={"round"} borderDimColor gap={2} paddingX={1}>
        <Text dimColor>
          {message.parts
            .filter((p) => p.type === "text")
            .map((p) => p.text)
            .join("")}
        </Text>
        <Badge color={"redBright"}>ME</Badge>
      </Box>
    </Box>
  );
}

// AI给结果的对话框，靠左摆放
function AIMessage({ message }: { message: UIMessage }) {
  return (
    <Box gap={2} paddingX={1} width={"80%"}>
      <Badge color={"blueBright"}>AI</Badge>
      <Box flexDirection="column" gap={1}>
        {message.parts
          .map((p, index) => {
            if (p.type === "text" && p.text.trim()) {
              const isStreaming = p.state === "streaming";
              return (
                <Markdown key={index.toString()} isStreaming={isStreaming}>
                  {p.text}
                </Markdown>
              );
            }

            if ("toolCallId" in p)
              return (
                <Text key={index.toString()}>
                  <Text backgroundColor={"yellowBright"}>
                    {p.type}({JSON.stringify(p.input ?? "{}")})
                  </Text>
                  <Text color={"yellowBright"} dimColor>
                    {" => "}
                  </Text>
                  <Text color={"yellowBright"} dimColor>
                    {/* 不能再这样直接断言为字符串了，因为调用了外部工具可能返回的不是string */}
                    {/* {p.output as string}  */}
                    {typeof p.output==="string"?p.output:JSON.stringify(p.output)} 
                  </Text>
                </Text>
              );
            return null;
          })
          .filter(Boolean)}

        {/* {message.parts
          .filter((p) => p.type === "text")
          .map((p) => p.text)
          .join("")} */}
      </Box>
    </Box>
  );
}

// AI正在思考中的对话框
function Thinking() {
  return (
    <Box gap={2}>
      <Spinner label="Thinking..." type="point" />
    </Box>
  );
}

export function Messages() {
  const snap = useSnapshot(uiStore);
  const messages = snap.messages as unknown as UIMessage[];

  return (
    <Box flexDirection="column" flexGrow={1} gap={2}>
      {messages.map((message) =>
        message.role === "user" ? (
          <UserMessage key={message.id} message={message} />
        ) : message.role === "assistant" ? (
          <AIMessage key={message.id} message={message} />
        ) : null,
      )}

      {snap.isThinking && !snap.approval && <Thinking />}
      {snap.approval && <Approval />}
    </Box>
  );
  // thinking组件仅仅在思考过程中渲染
  // 当AI询问用户是否要可以调用工具时，也不要渲染thinking组件
  // 将询问工具对话框和AI消息的对话框放在一块，看起来更加美观
}
