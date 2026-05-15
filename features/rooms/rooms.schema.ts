import { z } from "zod";

export const roomSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  type: z.string().min(1, "Debes seleccionar un tipo"),
  description: z.string().optional(),
  estimatedAreaM2: z.coerce.number().optional(),
});

export type RoomFormValues = z.infer<typeof roomSchema>;