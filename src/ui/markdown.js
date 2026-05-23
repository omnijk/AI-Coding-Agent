import { jsx as _jsx } from "react/jsx-runtime";
import dedent from 'dedent';
import { marked } from 'marked';
import { markedTerminal } from 'marked-terminal';
import { Text } from "ink";
marked.use(markedTerminal());
export function Markdown({ children, isStreaming }) {
    const text = marked.parse(dedent(children));
    return _jsx(Text, { dimColor: isStreaming, children: text });
}
//# sourceMappingURL=markdown.js.map