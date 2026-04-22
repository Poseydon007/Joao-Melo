import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { conversations } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import ChatLayout from "@/components/chat/ChatLayout";
import { getMessages } from "next-intl/server";

export const dynamic = "force-dynamic";

export default async function ChatPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const initialConversations = await db.query.conversations.findMany({
    where: eq(conversations.userId, session.user.id),
    orderBy: [desc(conversations.updatedAt)],
  });

  const messages = await getMessages();

  return (
    <ChatLayout 
      initialConversations={initialConversations} 
      user={session.user}
      intlMessages={messages}
    />
  );
}
