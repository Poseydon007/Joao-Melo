"use client";

import { useTranslations } from "next-intl";
import ReactMarkdown from "react-markdown";
import { User, Bot, Copy, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

export default function MessageBubble({ message }: { message: any }) {
  const t = useTranslations("Chat");
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex w-full gap-4 ${isUser ? "justify-end" : "justify-start"} px-4 md:px-8`}>
      {!isUser && (
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-sm bg-background border-[1.5px] border-primary/50 flex items-center justify-center text-primary relative overflow-hidden group shadow-neon/30">
            <Bot size={18} strokeWidth={1.5} />
          </div>
        </div>
      )}

      <div className={`flex flex-col gap-2 max-w-[85%] md:max-w-[70%] ${isUser ? "items-end" : "items-start"}`}>
        <div className={`px-5 py-4 text-[14px] leading-relaxed relative group
          ${isUser 
            ? "bg-surface-high text-main rounded-[12px_12px_2px_12px] border border-white/5" 
            : "bg-transparent text-foreground rounded-[12px_12px_12px_2px]"}
        `}>
          <div className="prose prose-invert prose-p:leading-relaxed prose-pre:bg-surface-highest prose-pre:border prose-pre:border-border/50 prose-code:text-primary max-w-none">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>

          {!isUser && (
            <button
               onClick={copyToClipboard}
               className="absolute -right-10 top-0 p-2 text-secondary/20 hover:text-primary transition-all opacity-0 group-hover:opacity-100"
            >
               {copied ? <Check size={14} className="text-primary" /> : <Copy size={14} />}
            </button>
          )}
        </div>
        
        <span className="text-[10px] text-secondary/20 uppercase font-sans tracking-widest px-1">
          {isUser ? "Employee" : "Primus Assistant"}
        </span>
      </div>

      {isUser && (
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary/60">
            <User size={18} />
          </div>
        </div>
      )}
    </div>
  );
}
