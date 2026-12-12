import { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/** Full-screen dark backdrop with the brand glows and grid (sign-in, loader, status pages). */
export const BrandBackdrop = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div
    className={cn(
      "relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background-color",
      className
    )}
  >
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
    {children}
  </div>
);

/** Shield mark + GEMINI SECURE wordmark. */
export const BrandLogo = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-3", className)}>
    <div className="flex size-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
      <ShieldCheck className="size-6 text-cyan-400" />
    </div>
    <span className="flex flex-col items-start gap-1.5">
      <span className="text-3xl font-extrabold leading-none tracking-tight text-base-color">
        GEMINI <span className="text-cyan-400">SECURE</span>
      </span>
      <span className="text-[11px] font-semibold uppercase leading-none tracking-[0.5em] text-secondbase-color">
        Community
      </span>
    </span>
  </div>
);
