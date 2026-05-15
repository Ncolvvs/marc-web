import type { Client, CreateClientInput } from "./clients.types";

const mockClients: Client[] = [
  {
    id: "1",
    name: "Carlos Muñoz",
    phone: "+56 9 8421 2211",
    email: "carlos@email.com",
    address: "Maipú, Santiago",
    notes: "Quiere remodelar fachada y acceso principal.",
    status: "active",
    createdAt: "2026-05-01",
  },
  {
    id: "2",
    name: "Fernanda Rojas",
    phone: "+56 9 3344 8877",
    email: "fernanda@email.com",
    address: "Las Condes, Santiago",
    notes: "Interesada en remodelación de cocina.",
    status: "active",
    createdAt: "2026-05-04",
  },
  {
    id: "3",
    name: "Constructora Norte SpA",
    phone: "+56 2 2345 1111",
    email: "contacto@constructoranorte.cl",
    address: "Providencia, Santiago",
    notes: "Cliente empresa, posibles proyectos recurrentes.",
    status: "inactive",
    createdAt: "2026-05-07",
  },
];

export async function getClients(): Promise<Client[]> {
  return Promise.resolve(mockClients);
}

export async function getClientById(id: string): Promise<Client | null> {
  const client = mockClients.find((item) => item.id === id);

  return Promise.resolve(client ?? null);
}

export async function createClient(input: CreateClientInput): Promise<Client> {
  const client: Client = {
    id: crypto.randomUUID(),
    ...input,
    status: "active",
    createdAt: new Date().toISOString(),
  };

  mockClients.unshift(client);

  return Promise.resolve(client);
}