import { PageHeader } from "@/components/layout/page-header";

import { ChatLayout } from "@/components/chat/chat-layout";

import { getConversation } from "@/features/chat/chat.api";

export default async function ChatPage() {
  const conversation = await getConversation();

  return (
    <div>
      <PageHeader
        title="Workspace IA"
        description="Conversa con Marc, genera propuestas visuales y organiza resultados por proyecto y sección."
      />

      <ChatLayout conversation={conversation} />
    </div>
  );
}