import type { ModelMessage } from "ai";
declare class AgentService {
    private abortController?;
    generateStream(messages: ModelMessage[]): Promise<import("ai").StreamTextResult<{
        get_system_date_time: import("ai").Tool<Record<string, never>, string>;
        read_file: import("ai").Tool<{
            path: string;
            reason: string;
        }, string>;
        write_file: import("ai").Tool<{
            path: string;
            content: string;
            reason: string;
        }, string>;
        list_files: import("ai").Tool<{
            directory: string;
            reason: string;
        }, string>;
    }, never>>;
    abort(reason: string): void;
    requestTool({ toolName, args, reason }: {
        toolName: string;
        args?: string;
        reason?: string;
    }): Promise<boolean>;
}
export declare const agentService: AgentService;
export {};
//# sourceMappingURL=agent.service.d.ts.map