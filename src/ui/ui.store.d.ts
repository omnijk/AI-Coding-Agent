import type { UIMessage } from "ai";
type UIStore = {
    messages: UIMessage[];
    isThinking: boolean;
    totalUsedTokens: number;
    maxContextWindowTokens: number;
    approval?: {
        toolName: string;
        args?: string | undefined;
        reason?: string | undefined;
        resolve: (approved: boolean) => void;
    } | undefined;
};
export declare const uiStore: UIStore;
export {};
//# sourceMappingURL=ui.store.d.ts.map