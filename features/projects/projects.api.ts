import type { CreateProjectInput, Project } from "./projects.types";

const mockProjects: Project[] = [
  {
    id: "1",
    clientId: "1",
    clientName: "Carlos Muñoz",
    title: "Remodelación fachada local comercial",
    description: "Cambio de fachada, muro blanco, wall panel negro y acceso vidriado.",
    propertyType: "Local comercial",
    style: "Moderno premium",
    status: "analysis",
    estimatedBudget: 3800000,
    createdAt: "2026-05-10",
  },
  {
    id: "2",
    clientId: "2",
    clientName: "Fernanda Rojas",
    title: "Remodelación cocina departamento",
    description: "Diseño moderno, cambio de muebles, cubierta y nueva iluminación.",
    propertyType: "Departamento",
    style: "Minimalista cálido",
    status: "ai_generated",
    estimatedBudget: 5200000,
    createdAt: "2026-05-12",
  },
];

export async function getProjects(): Promise<Project[]> {
  return Promise.resolve(mockProjects);
}

export async function getProjectById(id: string): Promise<Project | null> {
  const project = mockProjects.find((item) => item.id === id);

  return Promise.resolve(project ?? null);
}

export async function createProject(input: CreateProjectInput): Promise<Project> {
  const project: Project = {
    id: crypto.randomUUID(),
    clientName: "Cliente seleccionado",
    ...input,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  mockProjects.unshift(project);

  return Promise.resolve(project);
}