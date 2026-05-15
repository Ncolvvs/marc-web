export type ClientStatus = "active" | "inactive";

export type Client = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  notes?: string;
  status: ClientStatus;
  createdAt: string;
};

export type CreateClientInput = {
  name: string;
  phone: string;
  email?: string;
  address?: string;
  notes?: string;
};