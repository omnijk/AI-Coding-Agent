import { proxy } from "valtio";
export const uiStore = proxy({
    messages: [],
    isThinking: false,
    totalUsedTokens: 0,
    maxContextWindowTokens: 16000,
});
//# sourceMappingURL=ui.store.js.map