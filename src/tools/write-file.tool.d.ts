import z from "zod";
export declare const writeFileToolInputSchema: z.ZodObject<{
    path: z.ZodString;
    content: z.ZodString;
    reason: z.ZodString;
}, z.z.core.$strip>;
export declare const writeFileTool: import("ai").Tool<{
    path: string;
    content: string;
    reason: string;
}, string>;
//# sourceMappingURL=write-file.tool.d.ts.map