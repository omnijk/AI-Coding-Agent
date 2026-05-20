import {
  defaultTheme,
  extendTheme,
  ProgressBar,
  ThemeProvider,
} from "@inkjs/ui";
import { Box } from "ink";
import { useSyncExternalStore } from "react";
import { Hero } from "./hero.tsx";
import { Messages } from "./messages.tsx";
import { Usage } from "./usage.tsx";
import { UserInput } from "./user-input.tsx";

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

  // 标题hero，Messages信息，Usage使用帮助，UserInput输入框
  // 注意box组件的高度，由于不能像往常的css设置样式一样设置高度，此处使用
  return (
    <ThemeProvider theme={customTheme}>
      <Box flexDirection="column" minHeight={rows - 1} gap={1}>
        <Hero />
        <Messages />
        <Usage />
        <UserInput />
      </Box>
    </ThemeProvider>
  );
}
