import { z } from "zod";

export const proposalSchema = z.object({
  projectId: z.string().min(1),
  title: z.string().min(3),
  clientName: z.string().min(2),
  description: z.string().optional(),
  estimatedTotal: z.coerce.number().min(0),
});

export type ProposalFormValues = z.infer<typeof proposalSchema>;