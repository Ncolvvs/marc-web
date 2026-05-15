import type { AiRemodelStyle } from "@/features/ai/ai.types";
import { cn } from "@/lib/utils/cn";

type StyleSelectorProps = {
  value: AiRemodelStyle;
  onChange: (value: AiRemodelStyle) => void;
};

const styles: { value: AiRemodelStyle; label: string; description: string }[] =
  [
    {
      value: "modern",
      label: "Moderno",
      description: "Líneas limpias, materiales actuales y estética premium.",
    },
    {
      value: "minimalist",
      label: "Minimalista",
      description: "Diseño simple, elegante y con pocos elementos visuales.",
    },
    {
      value: "industrial",
      label: "Industrial",
      description: "Negro, metal, hormigón, madera y textura urbana.",
    },
    {
      value: "premium",
      label: "Premium",
      description: "Terminaciones elegantes, iluminación y alto impacto visual.",
    },
    {
      value: "warm",
      label: "Cálido",
      description: "Madera, tonos suaves y sensación acogedora.",
    },
    {
      value: "commercial",
      label: "Comercial",
      description: "Enfocado en locales, vitrinas, letreros y conversión.",
    },
  ];

export function StyleSelector({ value, onChange }: StyleSelectorProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {styles.map((style) => (
        <button
          key={style.value}
          type="button"
          onClick={() => onChange(style.value)}
          className={cn(
            "rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] p-4 text-left transition hover:border-[#D4A574]",
            value === style.value && "border-[#D4A574] bg-[#17130F]"
          )}
        >
          <p className="text-sm font-semibold text-white">{style.label}</p>
          <p className="mt-2 text-xs leading-5 text-[#A1A1AA]">
            {style.description}
          </p>
        </button>
      ))}
    </div>
  );
}