import {
  defaultTheme,
  extendTheme,
  ProgressBar,
  ThemeProvider,
} from "@inkjs/ui";
import { Box, useInput } from "ink";
import { useSyncExternalStore } from "react";
import { Hero } from "./hero.tsx";
import { Messages } from "./messages.tsx";
import { Usage } from "./usage.tsx";
import { UserInput } from "./user-input.tsx";
import { useSnapshot } from "valtio";
import { uiStore } from "./ui.store.ts";
import { Markdown } from "./markdown.tsx";

// 这是整个UI的入口文件,主文件main.ts只渲染这一个组件即可

const store = {
  subscribe: (callback: () => void) => {
    process.stdout.on("resize", callback);
    return () => process.stdout.off("resize", callback);
  },
  getRows: (): number => process.stdout.rows,
};

const customTheme = extendTheme(defaultTheme, {
  components: {
    ProgressBar: {
      styles: {
        container: () => ({ flexGrow: 1, minWidth: 15 }),
        completed: () => ({ color: "redBright" }),
      },
    },
  },
});

export function App() {
  const rows = useSyncExternalStore(store.subscribe, store.getRows);
  const snap = useSnapshot(uiStore);
  // 下面仅仅在非询问工具时渲染对话框，此处持久输入流监听，避免用户输入无反应的情况
  useInput(()=>{});

  // 标题hero，Messages信息，Usage使用帮助，UserInput输入框
  // 注意box组件的高度，由于不能像往常的css设置样式一样设置高度，此处使用
  // 要设置的是对话框的最小高度，否则会塌陷（文字超出对话框的情况）
  // 在询问用户是否可以使用工具时，不显示thinking和对话框
  // 此处可以使用条件渲染
  return (
    <ThemeProvider theme={customTheme}>
      <Box flexDirection="column" minHeight={rows - 1} gap={1}>
        <Hero />
        <Messages />
        {!snap.approval && (<>
          <Usage />
          <UserInput />
        </>)}
      </Box>
    </ThemeProvider>
  );
}
