"use client";

import { useState } from "react";
import type {
  ChatConversation,
  ChatMessage,
} from "@/features/chat/chat.types";

import { sendMessage } from "@/features/chat/chat.api";

import { ChatComposer } from "./chat-composer";
import { ChatGeneratedResult } from "./chat-generated-result";
import { ChatMessage as ChatBubble } from "./chat-message";
import { ChatProjectSelector } from "./chat-project-selector";

type ChatLayoutProps = {
  conversation: ChatConversation;
};

export function ChatLayout({
  conversation,
}: ChatLayoutProps) {
  const [messages, setMessages] = useState(conversation.messages);

  async function handleSend(input: {
    content: string;
    imageUrl?: string;
  }) {
    const response = await sendMessage(input);

    setMessages((current) => [...current, ...response]);
  }

  return (
    <div className="flex h-[calc(100vh-120px)] flex-col">
      <div className="mb-6">
        <ChatProjectSelector />
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto pr-2">
        {messages.map((message) => {
          if (message.type === "generated_result") {
            return (
              <ChatGeneratedResult
                key={message.id}
                message={message}
              />
            );
          }

          return (
            <ChatBubble
              key={message.id}
              message={message}
            />
          );
        })}
      </div>

      <div className="mt-6">
        <ChatComposer onSend={handleSend} />
      </div>
    </div>
  );
}