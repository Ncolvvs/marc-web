import type { ChatMessage as ChatMessageType } from "@/features/chat/chat.types";
import { cn } from "@/lib/utils/cn";

type ChatMessageProps = {
  message: ChatMessageType;
};

export function ChatMessage({ message }: ChatMessageProps) {
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={cn(
        "flex",
        isAssistant ? "justify-start" : "justify-end"
      )}
    >
      <div
        className={cn(
          "max-w-[820px] rounded-[24px] border px-5 py-4",
          isAssistant
            ? "border-[#1E1F23] bg-[#111214]"
            : "border-[#D4A574]/20 bg-[#D4A574]/10"
        )}
      >
        {message.imageUrl ? (
          <img
            src={message.imageUrl}
            alt=""
            className="mb-4 max-h-[340px] w-full rounded-2xl object-cover"
          />
        ) : null}

        <p className="text-sm leading-7 text-[#F5F5F5]">
          {message.content}
        </p>
      </div>
    </div>
  );
}