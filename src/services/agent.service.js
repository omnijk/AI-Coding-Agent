import { agent } from "../agent.js";
import { uiStore } from "../ui/ui.store.js";
class AgentService {
    abortController;
    async generateStream(messages) {
        this.abortController = new AbortController();
        const result = await agent.stream({
            messages,
            abortSignal: this.abortController.signal,
        });
        return result;
    }
    abort(reason) {
        this.abortController?.abort(reason);
    }
    async requestTool({ toolName, args, reason }) {
        try {
            return await new Promise((res) => {
                uiStore.approval = { toolName, args, reason, resolve: res };
            });
        }
        finally {
            uiStore.approval = undefined;
        }
    }
}
export const agentService = new AgentService();
//# sourceMappingURL=agent.service.js.map