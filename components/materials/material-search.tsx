"use client";

import { useState } from "react";
import { MaterialCard } from "./material-card";
import { searchMaterials } from "@/features/materials/materials.api";
import type {
  MaterialSearchResult,
  MaterialStore,
} from "@/features/materials/materials.types";

type MaterialSearchProps = {
  onAddMaterial?: (material: MaterialSearchResult) => void;
};

const stores: Array<MaterialStore | "Todas"> = [
  "Todas",
  "Sodimac",
  "Easy",
  "Construmart",
  "MercadoLibre",
  "Ferretería local",
];

export function MaterialSearch({ onAddMaterial }: MaterialSearchProps) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("Maipú");
  const [store, setStore] = useState("Todas");
  const [results, setResults] = useState<MaterialSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  async function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (query.trim().length < 2) return;

    try {
      setIsSearching(true);

      const data = await searchMaterials({
        query,
        location,
        store: store === "Todas" ? undefined : store,
      });

      setResults(data);
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <section className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
      <div>
        <h3 className="text-lg font-semibold text-white">
          Buscador de materiales
        </h3>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Busca materiales por nombre, tienda o ubicación cercana al proyecto.
        </p>
      </div>

      <form onSubmit={handleSearch} className="mt-6 grid gap-4 xl:grid-cols-[1.2fr_0.8fr_0.7fr_auto]">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ej: wall panel negro, pintura, adhesivo..."
          className="rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
        />

        <input
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder="Comuna o sector"
          className="rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
        />

        <select
          value={store}
          onChange={(event) => setStore(event.target.value)}
          className="rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none focus:border-[#D4A574]"
        >
          {stores.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={isSearching}
          className="rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90 disabled:opacity-60"
        >
          {isSearching ? "Buscando..." : "Buscar"}
        </button>
      </form>

      <div className="mt-6">
        {results.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {results.map((material) => (
              <MaterialCard
                key={material.id}
                material={material}
                onAdd={onAddMaterial}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] p-6 text-center">
            <p className="text-sm text-[#A1A1AA]">
              Realiza una búsqueda para comparar materiales disponibles.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}