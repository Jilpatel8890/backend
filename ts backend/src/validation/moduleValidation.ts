import { z } from "zod";

export const createModuleSchema = z.object({
  name: z.string().trim().min(2, "Module name is required").max(50),
});

export type CreateModuleDto = z.infer<typeof createModuleSchema>;

export const updateModuleSchema = z.object({
  name: z.string().trim().min(2).max(50),
});

export type UpdateModuleDto = z.infer<typeof updateModuleSchema>;
