import type {
  CreateQuotationInput,
  Quotation,
  QuotationItem,
} from "./quotations.types";

const quotationsByProject: Record<string, Quotation> = {};

function calculateItemsTotal(items: QuotationItem[]) {
  return items.reduce((sum, item) => sum + item.total, 0);
}

function calculateQuotation(input: CreateQuotationInput): Quotation {
  const materialsCost = calculateItemsTotal(input.items);
  const subtotal = materialsCost + input.laborCost;
  const marginAmount = subtotal * (input.marginPercentage / 100);
  const total = subtotal + marginAmount;

  return {
    id: crypto.randomUUID(),
    projectId: input.projectId,
    status: "draft",
    items: input.items,
    materialsCost,
    laborCost: input.laborCost,
    marginPercentage: input.marginPercentage,
    subtotal,
    marginAmount,
    total,
    notes: input.notes,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export async function getQuotationByProject(
  projectId: string
): Promise<Quotation | null> {
  return Promise.resolve(quotationsByProject[projectId] ?? null);
}

export async function saveQuotation(
  input: CreateQuotationInput
): Promise<Quotation> {
  const quotation = calculateQuotation(input);
  quotationsByProject[input.projectId] = quotation;

  return Promise.resolve(quotation);
}

export async function getQuotations(): Promise<Quotation[]> {
  return Promise.resolve(Object.values(quotationsByProject));
}