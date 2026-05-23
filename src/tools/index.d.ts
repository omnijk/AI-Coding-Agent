export declare const tools: {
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
};
//# sourceMappingURL=index.d.ts.map