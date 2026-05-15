import { z } from "zod";

export const projectSchema = z.object({
  clientId: z.string().min(1, "Debes seleccionar un cliente"),
  title: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  description: z.string().optional(),
  propertyType: z.string().min(2, "Ingresa el tipo de propiedad"),
  style: z.string().optional(),
  estimatedBudget: z.coerce.number().optional(),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;