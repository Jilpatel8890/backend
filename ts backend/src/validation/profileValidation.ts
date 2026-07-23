import { z } from "zod";

export const updateProfileSchema = z.object({
  bio: z.string().max(500).optional(),

  gender: z.string().max(20).optional(),

  dob: z.string().optional(),

  address: z.string().max(500).optional(),
});