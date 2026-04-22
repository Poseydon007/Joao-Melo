"use client";

import { useTranslations } from "next-intl";
import { Plus, Search, Settings, LogOut, Globe, MessageSquare } from "lucide-react";
import { useState } from "react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Sidebar({ 
  user, 
  conversations,
  onNewSession
}: { 
  user: any; 
  conversations: any[];
  onNewSession: () => void;
}) {
  const t = useTranslations("Chat");
  const [search, setSearch] = useState("");
  const router = useRouter();

  return (
    <aside className="w-[260px] h-screen bg-surface-low flex flex-col border-r border-white/5">
      {/* New Session Button */}
      <div className="p-6">
        <button
          onClick={onNewSession}
          className="w-full h-12 gradient-cta rounded-sm flex items-center justify-center gap-2 font-mono font-bold text-[13px] tracking-wider group transition-all"
        >
          <span>[ {t("newSession")} ]</span>
        </button>
      </div>

      {/* Search */}
      <div className="px-6 mb-4">
        <div className="relative group">
          <input
            type="text"
            placeholder={t("search")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2 text-[13px] text-slate-blue placeholder:text-slate-blue/20 transition-all outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Conversation List Container */}
      <div className="flex-1 overflow-y-auto px-4 space-y-6 scrollbar-hide py-2">
        <div className="space-y-1">
           <h3 className="text-[11px] uppercase text-slate-blue/40 tracking-[0.1em] px-2 mb-2 font-semibold">
             {t("today")}
           </h3>
           {conversations.map((conv) => (
             <button
               key={conv.id}
               onClick={() => router.push(`/chat/${conv.id}`)}
               className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-white/5 transition-colors text-left text-[13px] text-foreground group"
             >
               <span className="truncate flex-1">{conv.title}</span>
             </button>
           ))}
        </div>
      </div>

      {/* Bottom User Menu */}
      <div className="p-4 bg-surface-medium/50 border-t border-border/50 mt-auto">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-xs">
            {user.name?.[0] || user.email?.[0]}
          </div>
          <div className="flex-1 min-w-0">
             <p className="text-xs font-semibold text-foreground truncate">{user.name}</p>
             <p className="text-[10px] text-secondary/40 truncate">{user.email}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-2">
           <button className="flex flex-col items-center justify-center py-2 rounded-lg hover:bg-surface-high text-secondary/60 hover:text-primary transition-all">
             <Settings size={16} />
           </button>
           <button className="flex flex-col items-center justify-center py-2 rounded-lg hover:bg-surface-high text-secondary/60 hover:text-primary transition-all">
             <Globe size={16} />
           </button>
           <button 
             onClick={() => signOut()}
             className="flex flex-col items-center justify-center py-2 rounded-lg hover:bg-surface-high text-secondary/60 hover:text-primary transition-all"
           >
             <LogOut size={16} />
           </button>
        </div>
      </div>
    </aside>
  );
}
