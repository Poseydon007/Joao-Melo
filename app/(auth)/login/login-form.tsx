"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { authenticate } from "./actions";

export default function LoginForm() {
  const t = useTranslations("Login");
  const [errorMessage, dispatch, isPending] = useActionState(
    authenticate,
    undefined,
  );
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={dispatch} className="w-full space-y-6">
      <div className="space-y-2">
        <label className="text-[11px] font-sans font-semibold tracking-widest text-slate-blue/60 uppercase px-1">
          {t("email")}
        </label>
        <div className="relative group">
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-slate-blue/20 transition-all outline-none focus:border-primary"
            placeholder="hello@we-primus.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[11px] font-sans font-semibold tracking-widest text-slate-blue/60 uppercase px-1">
          {t("password")}
        </label>
        <div className="relative group">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm text-foreground outline-none transition-all focus:border-primary"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-blue/40 hover:text-primary transition-colors"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      {errorMessage && (
        <p className="text-xs text-red-500 bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-sm animate-in fade-in slide-in-from-top-1">
          {errorMessage === "Invalid credentials." ? t("error") : errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full h-14 gradient-cta rounded-sm font-mono font-bold text-[13px] tracking-wider uppercase disabled:opacity-50 disabled:cursor-not-allowed group transition-all"
      >
        {isPending ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="animate-spin" size={16} />
            [ {t("loading") || "SIGNING IN..."} ]
          </span>
        ) : (
          <span>[ {t("signIn")} ]</span>
        )}
      </button>
    </form>
  );
}
