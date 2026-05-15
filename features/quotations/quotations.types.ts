export type QuotationStatus = "draft" | "sent" | "approved" | "rejected";

export type QuotationItem = {
  id: string;
  name: string;
  description?: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
};

export type Quotation = {
  id: string;
  projectId: string;
  status: QuotationStatus;
  items: QuotationItem[];
  materialsCost: number;
  laborCost: number;
  marginPercentage: number;
  subtotal: number;
  marginAmount: number;
  total: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateQuotationInput = {
  projectId: string;
  items: QuotationItem[];
  laborCost: number;
  marginPercentage: number;
  notes?: string;
};