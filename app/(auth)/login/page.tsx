import { Metadata } from "next";
import LoginForm from "./login-form";
import { getMessages, getLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Login | True East",
};

export default async function LoginPage() {
  const messages = await getMessages();
  const locale = await getLocale();

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <main className="min-h-screen w-full relative flex items-center justify-center overflow-hidden bg-background">
        {/* Subtle haze on the left */}
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
        
        {/* Centered Column */}
        <div className="z-10 w-full max-w-md px-6 flex flex-col items-center">
          {/* Neon Logo - Placeholder or stylized text */}
          <div className="mb-8 flex flex-col items-center">
             <h1 className="text-[120px] md:text-[180px] font-display font-bold leading-none text-primary drop-shadow-logo select-none">
               WE
             </h1>
             <p className="mt-4 font-sans text-sm tracking-[0.2em] uppercase text-secondary/60">
               TRUE EAST MINING PORTAL
             </p>
          </div>

          <LoginForm />
          
          <div className="mt-8">
            <button className="text-secondary/40 text-xs hover:text-primary transition-colors cursor-not-allowed">
              Forgot password?
            </button>
          </div>
        </div>
        
        {/* Small brand footer logo if needed */}
        <div className="absolute bottom-6 right-6 opacity-40">
           <span className="text-[10px] font-display text-primary">PRIMUS</span>
        </div>
      </main>
    </NextIntlClientProvider>
  );
}
