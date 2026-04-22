"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Square, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ChatComposer({
  onSend,
  onStop,
  isLoading,
  isDisabled
}: {
  onSend: (content: string) => void;
  onStop: () => void;
  isLoading: boolean;
  isDisabled: boolean;
}) {
  const t = useTranslations("Chat");
  const [content, setContent] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [content]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if (content.trim() && !isLoading && !isDisabled) {
      onSend(content);
      setContent("");
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="relative bg-surface-high border border-white/5 rounded-lg p-4 transition-all focus-within:border-primary/20">
        <textarea
          ref={textareaRef}
          rows={1}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isDisabled}
          placeholder={t("placeholder")}
          className="w-full bg-transparent border-none focus:ring-0 text-[14px] text-foreground py-1 resize-none max-h-[200px] scrollbar-hide outline-none placeholder:text-white/20 pb-8"
        />

        <div className="flex items-center justify-between mt-2">
          <div className="bg-black/30 text-primary font-mono text-[10px] px-2 py-0.5 rounded-sm border border-primary/20 uppercase tracking-wider">
            {t("model")}
          </div>

          <div className="flex items-center gap-2">
            {isLoading ? (
              <button
                onClick={onStop}
                className="p-2 text-secondary hover:text-red-500 transition-colors"
                title={t("stop")}
              >
                <Square size={16} fill="currentColor" />
              </button>
            ) : (
              <button
                onClick={handleSend}
                disabled={!content.trim() || isDisabled}
                className="p-2 text-primary disabled:opacity-30 transition-all hover:scale-110 active:scale-95"
                title={t("send")}
              >
                <Send size={20} strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
