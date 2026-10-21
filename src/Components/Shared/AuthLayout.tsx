import { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";

interface AuthLayoutProps {
  subtitle: string;
  cardTitle: string;
  cardDescription: string;
  children: ReactNode;
}

export const authInputClassName =
  "bg-[#0b1324]! border-white/10! focus:border-cyan-400/60! h-11! py-0! text-sm! text-base-color placeholder:text-secondbase-color/50!";

export const authButtonClassName =
  "w-full h-11 bg-secondary-color text-white font-semibold hover:bg-secondary-color/90";

const AuthLayout = ({ subtitle, cardTitle, cardDescription, children }: AuthLayoutProps) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background-color flex items-center justify-center">
      <div className="pointer-events-none absolute -top-40 -left-40 size-[480px] rounded-full bg-secondary-color/25 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 size-[480px] rounded-full bg-cyan-400/15 blur-[120px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative w-full mx-auto px-4 py-10 max-w-sm sm:max-w-md">
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
                <ShieldCheck className="size-6 text-cyan-400" />
              </div>
              <span className="flex flex-col items-start gap-1.5">
                <span className="text-3xl font-extrabold tracking-tight leading-none text-base-color">
                  GEMINI <span className="text-cyan-400">SECURE</span>
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.5em] leading-none text-secondbase-color">
                  Community
                </span>
              </span>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-secondbase-color">
              Admin Portal
            </span>
            <p className="text-sm text-secondbase-color">{subtitle}</p>
          </div>

          <div className="w-full rounded-2xl border border-[#18233c] bg-primary-color/90 p-6 sm:p-8 shadow-2xl shadow-black/40 backdrop-blur">
            <h2 className="text-xl font-bold text-base-color">{cardTitle}</h2>
            <p className="text-sm text-secondbase-color mt-1.5 mb-6">{cardDescription}</p>
            {children}
          </div>

          <p className="text-xs text-secondbase-color/60">
            &copy; {new Date().getFullYear()} Gemini Secure Community. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
