import { ReactNode } from "react";
import { BrandBackdrop, BrandLogo } from "./BrandScreen";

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
    <BrandBackdrop>
      <div className="relative w-full mx-auto px-4 py-10 max-w-sm sm:max-w-md">
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-3 text-center">
            <BrandLogo />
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
    </BrandBackdrop>
  );
};

export default AuthLayout;
