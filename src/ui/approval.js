import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Text } from "ink";
import { useSnapshot } from "valtio";
import { uiStore } from "./ui.store.js";
import { Alert, ConfirmInput } from "@inkjs/ui";
import { styleText } from "node:util";
export function Approval() {
    // 该组件用于询问用户是否允许调用工具
    // 返回一个提醒框组件
    const snap = useSnapshot(uiStore);
    const approval = snap.approval;
    if (!approval) {
        return null;
    }
    return _jsxs(Box, { flexDirection: "column", gap: 1, children: [_jsx(Alert, { variant: "warning", title: styleText("yellowBright", `${approval.toolName}`), children: "Do you want to approve this tool call?" }), _jsxs(Text, { color: "yellowBright", children: [_jsx(ConfirmInput, { submitOnEnter: true, onConfirm: () => { approval.resolve(true); }, onCancel: () => { approval.resolve(false); } }), "", "(Press \"y\" for approve, \"n\" for reject)"] })] });
}
//# sourceMappingURL=approval.js.map