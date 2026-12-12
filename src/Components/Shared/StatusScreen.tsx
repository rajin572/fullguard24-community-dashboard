import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BrandBackdrop, BrandLogo } from "./BrandScreen";

interface StatusScreenProps {
  icon: ReactNode;
  /** Small label above the title, e.g. "404" or "Session". */
  code?: string;
  title: string;
  description: ReactNode;
  actions: ReactNode;
  /** Extra content under the description, e.g. error details in development. */
  children?: ReactNode;
  /** Inline: render inside the dashboard (sidebar stays); otherwise a full branded page. */
  inline?: boolean;
  tone?: "cyan" | "amber" | "rose";
}

const TONE_CLASS = {
  cyan: "border-cyan-400/30 bg-cyan-400/10 text-cyan-400",
  amber: "border-amber-400/30 bg-amber-400/10 text-amber-400",
  rose: "border-rose-400/30 bg-rose-400/10 text-rose-400",
};

/** Branded error / not-found / session screen. */
const StatusScreen = ({
  icon,
  code,
  title,
  description,
  actions,
  children,
  inline = false,
  tone = "cyan",
}: StatusScreenProps) => {
  const card = (
    <div className="relative w-full max-w-md rounded-2xl border border-[#18233c] bg-primary-color/90 p-6 text-center shadow-2xl shadow-black/40 backdrop-blur sm:p-8">
      <div className={cn("mx-auto flex size-14 items-center justify-center rounded-2xl border", TONE_CLASS[tone])}>
        {icon}
      </div>
      {code && (
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-secondbase-color">{code}</p>
      )}
      <h1 className={cn("text-xl font-bold text-base-color sm:text-2xl", code ? "mt-1.5" : "mt-5")}>{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-secondbase-color">{description}</p>
      {children}
      <div className="mt-6 flex flex-col-reverse justify-center gap-2.5 sm:flex-row">{actions}</div>
    </div>
  );

  if (inline) {
    return <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">{card}</div>;
  }

  return (
    <BrandBackdrop>
      <div className="relative flex w-full flex-col items-center gap-8 px-4 py-10">
        <BrandLogo />
        {card}
        <p className="text-xs text-secondbase-color/60">
          &copy; {new Date().getFullYear()} Gemini Secure Community. All rights reserved.
        </p>
      </div>
    </BrandBackdrop>
  );
};

export const STATUS_PRIMARY_BUTTON =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-secondary-color px-5 text-sm font-semibold text-white transition-colors hover:bg-secondary-color/90";
export const STATUS_SECONDARY_BUTTON =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 text-sm font-semibold text-base-color transition-colors hover:bg-white/10";

export default StatusScreen;
