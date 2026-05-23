import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ProgressBar } from "@inkjs/ui";
import { Box, Spacer, Text } from "ink";
import Gradient from "ink-gradient";
import { useSnapshot } from "valtio";
import { uiStore } from "./ui.store.js";
export function Usage() {
    const snap = useSnapshot(uiStore);
    const percentage = Math.round((snap.totalUsedTokens / snap.maxContextWindowTokens) * 100 * 1000) / 1000;
    return (_jsxs(Box, { children: [_jsx(Gradient, { name: "morning", children: _jsx(Text, { children: "1. press 'ctrl+c' to quit | 2. input '/?' to get help" }) }), _jsx(Spacer, {}), _jsxs(Box, { children: [_jsxs(Text, { children: ["Total Used Tokens: ", snap.totalUsedTokens, " | Context Window: ", " ", percentage, "%", "", " "] }), _jsx(ProgressBar, { value: 56 })] })] }));
}
//# sourceMappingURL=usage.js.map