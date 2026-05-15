import type { MaterialSearchResult } from "@/features/materials/materials.types";

type MaterialCardProps = {
  material: MaterialSearchResult;
  onAdd?: (material: MaterialSearchResult) => void;
};

export function MaterialCard({ material, onAdd }: MaterialCardProps) {
  return (
    <article className="overflow-hidden rounded-[24px] border border-[#1E1F23] bg-[#111214]">
      {material.imageUrl ? (
        <img
          src={material.imageUrl}
          alt={material.name}
          className="h-44 w-full object-cover"
        />
      ) : (
        <div className="flex h-44 items-center justify-center bg-[#0B0B0C] text-sm text-[#71717A]">
          Sin imagen
        </div>
      )}

      <div className="p-5">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-[#0B0B0C] px-3 py-1 text-xs text-[#D4A574]">
            {material.store}
          </span>
          <span className="rounded-full bg-[#0B0B0C] px-3 py-1 text-xs text-[#A1A1AA]">
            {material.stockStatus}
          </span>
        </div>

        <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-white">
          {material.name}
        </h3>

        <p className="mt-3 text-2xl font-semibold text-white">
          {new Intl.NumberFormat("es-CL", {
            style: "currency",
            currency: "CLP",
          }).format(material.price)}
        </p>

        <p className="mt-1 text-xs text-[#A1A1AA]">
          por {material.unit} · calidad {material.quality}
        </p>

        <p className="mt-3 text-xs text-[#A1A1AA]">
          {material.location}
          {material.distanceKm ? ` · ${material.distanceKm} km aprox.` : ""}
        </p>

        <div className="mt-5 flex gap-2">
          <a
            href={material.productUrl}
            target="_blank"
            className="flex-1 rounded-2xl border border-[#1E1F23] px-4 py-3 text-center text-sm text-[#A1A1AA] transition hover:text-white"
          >
            Ver tienda
          </a>

          <button
            type="button"
            onClick={() => onAdd?.(material)}
            className="flex-1 rounded-2xl bg-[#D4A574] px-4 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90"
          >
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}