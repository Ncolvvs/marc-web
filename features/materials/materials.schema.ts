import { z } from "zod";

export const materialSearchSchema = z.object({
  query: z.string().min(2, "Ingresa al menos 2 caracteres"),
  location: z.string().optional(),
  store: z.string().optional(),
});

export type MaterialSearchFormValues = z.infer<typeof materialSearchSchema>;