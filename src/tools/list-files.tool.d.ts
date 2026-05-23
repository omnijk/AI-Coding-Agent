import z from "zod";
export declare const listFilesToolInputSchema: z.ZodObject<{
    directory: z.ZodString;
    reason: z.ZodString;
}, z.z.core.$strip>;
export declare const listFilesTool: import("ai").Tool<{
    directory: string;
    reason: string;
}, string>;
//# sourceMappingURL=list-files.tool.d.ts.map