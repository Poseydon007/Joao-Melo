"use client";

import { useChat } from "@ai-sdk/react";
import Sidebar from "./Sidebar";
import ChatComposer from "./ChatComposer";
import MessageBubble from "./MessageBubble";
import { useState, useRef, useEffect } from "react";
import { Menu, X, Info } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

import { NextIntlClientProvider } from "next-intl";

export default function ChatLayout({ 
  initialConversations, 
  user,
  intlMessages,
}: { 
  initialConversations: any[]; 
  user: any;
  intlMessages: any;
}) {
  const t = useTranslations("Chat");
  const locale = useLocale();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isRightRailVisible, setIsRightRailVisible] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const toggleLocale = () => {
    const nextLocale = locale === "en" ? "ar" : "en";
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000`;
    window.location.reload();
  };

  const { messages, append, isLoading, stop, reload } = useChat({
    api: "/api/chat",
  } as any) as any;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleNewSession = () => {
     // Clear chat state and redirect to /chat
     window.location.href = "/chat";
  };

  return (
    <NextIntlClientProvider messages={intlMessages} locale={locale}>
      <div className="flex h-screen w-full bg-background overflow-hidden overflow-x-hidden">
        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Left Rail */}
        <div className={`fixed md:relative z-50 transition-transform duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
          <Sidebar 
            user={user} 
            conversations={initialConversations} 
            onNewSession={handleNewSession}
          />
        </div>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0 bg-background relative">
          {/* Header */}
          <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-background/50 backdrop-blur-md sticky top-0 z-30">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="md:hidden text-primary p-2 hover:bg-white/5 rounded-sm transition-colors"
              >
                <Menu size={20} />
              </button>
              <h1 className="font-display font-medium text-[15px] tracking-tight text-foreground truncate max-w-[200px] md:max-w-md">
                {messages.length > 0 ? "Conversation Detail" : t("title")}
              </h1>
            </div>

            <div className="flex items-center gap-6">
               <button 
                 onClick={toggleLocale}
                 className="text-xs font-semibold text-slate-blue hover:text-primary transition-colors uppercase tracking-widest"
               >
                 {locale === "en" ? (
                   <span>EN / <span className="opacity-30">AR</span></span>
                 ) : (
                   <span><span className="opacity-30">EN</span> / AR</span>
                 )}
               </button>
               <button 
                 onClick={() => setIsRightRailVisible(!isRightRailVisible)}
                 className={`p-2 transition-colors ${isRightRailVisible ? "text-primary" : "text-slate-blue hover:text-primary"}`}
               >
                 <Info size={20} strokeWidth={1.5} />
               </button>
            </div>
          </header>

          {/* Messages Segment */}
          <div className="flex-1 overflow-y-auto px-4 py-8 space-y-6 scroll-smooth scrollbar-hide">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center opacity-30 select-none">
                 <h1 className="text-6xl font-display font-bold text-primary/20">WE</h1>
                 <p className="mt-4 text-xs font-sans tracking-widest uppercase">{t("model")}</p>
              </div>
            )}
            {messages?.map((m: any) => (
              <MessageBubble key={m.id} message={m} />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Composer Segment */}
          <ChatComposer 
            onSend={(content) => append({ content, role: "user" })}
            onStop={stop}
            isLoading={isLoading}
            isDisabled={false}
          />
        </main>

        {/* Right Rail (Teaser) */}
        <aside className={`w-[280px] bg-surface-low border-l border-border/50 flex flex-col p-6 transition-all duration-300 
          ${isRightRailVisible ? "translate-x-0" : "translate-x-full fixed right-0 hidden md:flex"}
        `}>
           <div className="glassmorphism rounded-xl p-6 flex flex-col gap-4 border-primary/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-display font-bold uppercase tracking-wider text-secondary/80">
                  {t("knowledge")}
                </h3>
                <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded font-mono">
                  {t("comingSoon")}
                </span>
              </div>
              <div className="w-full aspect-square bg-surface-medium rounded-lg border border-dashed border-border flex items-center justify-center opacity-40">
                 <span className="text-[10px] text-secondary/40 uppercase tracking-tighter">Document Vault</span>
              </div>
              <p className="text-[11px] text-secondary/40 leading-relaxed italic">
                Semantic RAG integration and document processing utilities will be provisioned in the nächste generation of Primus.
              </p>
           </div>
        </aside>
      </div>
    </NextIntlClientProvider>
  );
}
