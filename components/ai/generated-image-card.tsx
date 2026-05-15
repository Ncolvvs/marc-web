import type { GeneratedImage } from "@/features/ai/ai.types";

type GeneratedImageCardProps = {
  image: GeneratedImage;
};

export function GeneratedImageCard({ image }: GeneratedImageCardProps) {
  return (
    <article className="overflow-hidden rounded-[24px] border border-[#1E1F23] bg-[#111214]">
      <img
        src={image.generatedImageUrl}
        alt="Imagen generada"
        className="h-64 w-full object-cover"
      />

      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full bg-[#0B0B0C] px-3 py-1 text-xs text-[#D4A574]">
            {image.style}
          </span>

          <span className="text-xs text-[#71717A]">
            {new Date(image.createdAt).toLocaleDateString("es-CL")}
          </span>
        </div>

        <p className="line-clamp-3 text-sm leading-6 text-[#D4D4D8]">
          {image.prompt}
        </p>
      </div>
    </article>
  );
}