import z from "zod";
export declare const readFileToolInputSchema: z.ZodObject<{
    path: z.ZodString;
    reason: z.ZodString;
}, z.z.core.$strip>;
export declare const readFileTool: import("ai").Tool<{
    path: string;
    reason: string;
}, string>;
//# sourceMappingURL=read-file.tool.d.ts.map