import { jsx as _jsx } from "react/jsx-runtime";
import { Box, Text } from "ink";
import BigText from "ink-big-text";
import Gradient from "ink-gradient";
// 引入渐变色和大文本，具体的样式
// 是可以在控制台中显示，具体怎么使用、以及有哪些属性和对应的取值查阅官方文档即可
// 或者ctrl+点击，直接跳转至源码查看，其中有example作为示例
export function Hero() {
    return (_jsx(Box, { alignSelf: "center", children: _jsx(Gradient, { name: "morning", children: _jsx(BigText, { font: "tiny", text: "AI CODING AGENT" }) }) }));
}
//# sourceMappingURL=hero.js.map