import type { GeneratedImage } from "@/features/ai/ai.types";

type BeforeAfterViewerProps = {
  image?: GeneratedImage;
};

export function BeforeAfterViewer({ image }: BeforeAfterViewerProps) {
  if (!image) {
    return (
      <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-8 text-center">
        <h3 className="text-lg font-semibold text-white">
          Sin comparación disponible
        </h3>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Genera una propuesta IA para comparar el antes y después.
        </p>
      </div>
    );
  }

  return (
    <section className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
      <h3 className="text-lg font-semibold text-white">Antes / Después</h3>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-[#1E1F23]">
          <div className="border-b border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-[#A1A1AA]">
            Antes
          </div>
          <img
            src={image.originalImageUrl}
            alt="Antes"
            className="h-80 w-full object-cover"
          />
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#1E1F23]">
          <div className="border-b border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-[#A1A1AA]">
            Después IA
          </div>
          <img
            src={image.generatedImageUrl}
            alt="Después"
            className="h-80 w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}