import { z } from "zod";

export const quotationItemSchema = z.object({
  name: z.string().min(2, "Ingresa el nombre de la partida"),
  description: z.string().optional(),
  quantity: z.coerce.number().min(1, "La cantidad debe ser mayor a 0"),
  unit: z.string().min(1, "Ingresa la unidad"),
  unitPrice: z.coerce.number().min(0, "El precio no puede ser negativo"),
});

export const quotationSchema = z.object({
  items: z.array(quotationItemSchema).min(1, "Agrega al menos una partida"),
  laborCost: z.coerce.number().min(0),
  marginPercentage: z.coerce.number().min(0).max(100),
  notes: z.string().optional(),
});

export type QuotationItemFormValues = z.infer<typeof quotationItemSchema>;
export type QuotationFormValues = z.infer<typeof quotationSchema>;