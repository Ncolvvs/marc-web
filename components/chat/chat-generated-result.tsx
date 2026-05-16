import type { ChatMessage } from "@/features/chat/chat.types";

type ChatGeneratedResultProps = {
  message: ChatMessage;
};

export function ChatGeneratedResult({
  message,
}: ChatGeneratedResultProps) {
  return (
    <div className="rounded-[28px] border border-[#1E1F23] bg-[#111214] p-5">
      <div className="mb-5">
        <p className="text-sm font-medium text-[#D4A574]">
          Propuesta generada
        </p>

        <p className="mt-2 text-sm leading-6 text-[#D4D4D8]">
          {message.content}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {message.generatedImages?.map((image) => (
          <div
            key={image.id}
            className="overflow-hidden rounded-3xl border border-[#1E1F23]"
          >
            <img
              src={image.imageUrl}
              alt=""
              className="aspect-square w-full object-cover"
            />

            <div className="border-t border-[#1E1F23] p-4">
              <p className="text-xs leading-5 text-[#A1A1AA]">
                {image.prompt}
              </p>

              <div className="mt-4 flex gap-2">
                <button className="rounded-xl bg-[#D4A574] px-4 py-2 text-xs font-medium text-[#0B0B0C]">
                  Guardar en sección
                </button>

                <button className="rounded-xl border border-[#1E1F23] px-4 py-2 text-xs text-[#A1A1AA]">
                  Variación
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}