import type {
  MaterialSearchFilters,
  MaterialSearchResult,
  ProjectMaterial,
} from "./materials.types";

const mockMaterials: MaterialSearchResult[] = [
  {
    id: "1",
    name: "Wall panel negro ranurado PVC 2.90m",
    store: "Sodimac",
    price: 18990,
    unit: "unidad",
    imageUrl:
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=800",
    productUrl: "#",
    location: "Maipú",
    distanceKm: 4.2,
    quality: "Alta",
    stockStatus: "Disponible",
  },
  {
    id: "2",
    name: "Panel decorativo interior negro madera",
    store: "Easy",
    price: 17490,
    unit: "unidad",
    imageUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800",
    productUrl: "#",
    location: "Cerrillos",
    distanceKm: 7.1,
    quality: "Media",
    stockStatus: "Stock bajo",
  },
  {
    id: "3",
    name: "Adhesivo montaje alta resistencia 300ml",
    store: "Construmart",
    price: 5990,
    unit: "unidad",
    imageUrl:
      "https://images.unsplash.com/photo-1581092919535-7146ff1a590b?q=80&w=800",
    productUrl: "#",
    location: "Estación Central",
    distanceKm: 9.4,
    quality: "Alta",
    stockStatus: "Disponible",
  },
  {
    id: "4",
    name: "Pintura esmalte al agua negro mate 1 galón",
    store: "Sodimac",
    price: 24990,
    unit: "galón",
    imageUrl:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=800",
    productUrl: "#",
    location: "Maipú",
    distanceKm: 4.2,
    quality: "Alta",
    stockStatus: "Disponible",
  },
  {
    id: "5",
    name: "Luz LED lineal cálida para exterior",
    store: "MercadoLibre",
    price: 12990,
    unit: "unidad",
    imageUrl:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=800",
    productUrl: "#",
    location: "Despacho a domicilio",
    distanceKm: undefined,
    quality: "Media",
    stockStatus: "Disponible",
  },
];

const selectedMaterialsByProject: Record<string, ProjectMaterial[]> = {
  "1": [],
};

export async function searchMaterials(
  filters: MaterialSearchFilters
): Promise<MaterialSearchResult[]> {
  const query = filters.query.toLowerCase().trim();
  const location = filters.location?.toLowerCase().trim();
  const store = filters.store?.toLowerCase().trim();

  const results = mockMaterials.filter((material) => {
    const matchesQuery = material.name.toLowerCase().includes(query);
    const matchesLocation = location
      ? material.location.toLowerCase().includes(location)
      : true;
    const matchesStore = store
      ? material.store.toLowerCase() === store
      : true;

    return matchesQuery && matchesLocation && matchesStore;
  });

  return Promise.resolve(results);
}

export async function getProjectMaterials(
  projectId: string
): Promise<ProjectMaterial[]> {
  return Promise.resolve(selectedMaterialsByProject[projectId] ?? []);
}

export async function addMaterialToProject(input: {
  projectId: string;
  material: MaterialSearchResult;
  quantity: number;
}): Promise<ProjectMaterial> {
  const projectMaterial: ProjectMaterial = {
    ...input.material,
    projectId: input.projectId,
    quantity: input.quantity,
    total: input.material.price * input.quantity,
  };

  const current = selectedMaterialsByProject[input.projectId] ?? [];
  selectedMaterialsByProject[input.projectId] = [projectMaterial, ...current];

  return Promise.resolve(projectMaterial);
}

export async function removeProjectMaterial(input: {
  projectId: string;
  materialId: string;
}): Promise<void> {
  const current = selectedMaterialsByProject[input.projectId] ?? [];

  selectedMaterialsByProject[input.projectId] = current.filter(
    (material) => material.id !== input.materialId
  );

  return Promise.resolve();
}