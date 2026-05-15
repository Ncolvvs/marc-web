import { z } from "zod";

export const aiGenerationSchema = z.object({
  style: z.string().min(1, "Debes seleccionar un estilo"),
  prompt: z.string().min(10, "Describe mejor lo que quieres generar"),
});

export type AiGenerationFormValues = z.infer<typeof aiGenerationSchema>;