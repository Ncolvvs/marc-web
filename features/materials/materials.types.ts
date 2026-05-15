export type MaterialStore =
  | "Sodimac"
  | "Easy"
  | "Construmart"
  | "MercadoLibre"
  | "Ferretería local";

export type MaterialQuality = "Alta" | "Media" | "Económica";

export type MaterialSearchResult = {
  id: string;
  name: string;
  store: MaterialStore;
  price: number;
  unit: string;
  imageUrl?: string;
  productUrl: string;
  location: string;
  distanceKm?: number;
  quality: MaterialQuality;
  stockStatus: "Disponible" | "Stock bajo" | "Sin stock";
};

export type ProjectMaterial = MaterialSearchResult & {
  projectId: string;
  quantity: number;
  total: number;
};

export type MaterialSearchFilters = {
  query: string;
  location?: string;
  store?: string;
};