"use client";

import { useRef, useState } from "react";
import { Mic, Paperclip, SendHorizontal } from "lucide-react";

type ChatComposerProps = {
  onSend: (input: {
    content: string;
    imageUrl?: string;
  }) => void | Promise<void>;
};

export function ChatComposer({ onSend }: ChatComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [input, setInput] = useState("");
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");

  function handleInput(value: string) {
    setInput(value);

    window.requestAnimationFrame(() => {
      if (!textareaRef.current) return;

      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    });
  }

  function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploadedImageUrl(URL.createObjectURL(file));
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!input.trim()) return;

    await onSend({
      content: input,
      imageUrl: uploadedImageUrl || undefined,
    });

    setInput("");
    setUploadedImageUrl("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "44px";
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] border border-[#1E1F23] bg-[#111214] p-3"
    >
      {uploadedImageUrl ? (
        <div className="mb-4 overflow-hidden rounded-2xl border border-[#1E1F23]">
          <img
            src={uploadedImageUrl}
            alt=""
            className="h-32 w-full object-cover"
          />
        </div>
      ) : null}

      <div className="flex items-end gap-2">
        <label className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#1E1F23] bg-[#0B0B0C] text-[#A1A1AA]">
          <Paperclip className="h-5 w-5" />

          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="sr-only"
          />
        </label>

        <textarea
          ref={textareaRef}
          value={input}
          onChange={(event) => handleInput(event.target.value)}
          rows={1}
          placeholder="Describe qué quieres remodelar..."
          className="max-h-40 min-h-11 flex-1 resize-none overflow-hidden bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-[#52525B]"
        />

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-[#1E1F23] bg-[#0B0B0C] text-[#A1A1AA]"
        >
          <Mic className="h-5 w-5" />
        </button>

        <button
          type="submit"
          className="grid h-11 w-11 place-items-center rounded-full bg-[#D4A574] text-[#0B0B0C]"
        >
          <SendHorizontal className="h-5 w-5" />
        </button>
      </div>
    </form>
  );
}