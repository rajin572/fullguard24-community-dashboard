import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: { box: "size-12", icon: "size-5", ring: 2 },
  lg: { box: "size-20", icon: "size-8", ring: 3 },
};

interface ShieldLoaderProps {
  size?: keyof typeof SIZES;
  label?: string;
  className?: string;
}

/**
 * Security-themed loader: a cyan shield being scanned, inside a spinning ring.
 * Used by SpinLoader (in pages) and Loading (startup screen).
 */
const ShieldLoader = ({ size = "sm", label, className }: ShieldLoaderProps) => {
  const { box, icon, ring } = SIZES[size];
  // Keeps only an outer band of the conic gradient, so it reads as a ring.
  const ringMask = `radial-gradient(farthest-side, transparent calc(100% - ${ring}px), #000 calc(100% - ${ring}px))`;

  return (
    <div role="status" aria-label={label ?? "Loading"} className={cn("flex flex-col items-center gap-3", className)}>
      <div className={cn("relative", box)}>
        <span className="absolute inset-0 rounded-full border border-white/10" style={{ borderWidth: ring }} />
        <span
          className="absolute inset-0 animate-spin rounded-full [animation-duration:1.1s] motion-reduce:animate-none"
          style={{
            background: "conic-gradient(from 0deg, transparent 0deg, rgba(32, 97, 239, 0.15) 90deg, #2061ef 220deg, #22d3ee 340deg, transparent 360deg)",
            mask: ringMask,
            WebkitMask: ringMask,
          }}
        />
        <span className="absolute inset-[22%] overflow-hidden rounded-xl border border-cyan-400/30 bg-cyan-400/10">
          <ShieldCheck className={cn("absolute inset-0 m-auto text-cyan-400", icon)} />
          <span className="absolute inset-x-0 h-1/3 animate-[shield-scan_1.6s_ease-in-out_infinite] bg-linear-to-b from-transparent via-cyan-300/50 to-transparent motion-reduce:hidden" />
        </span>
      </div>
      {label && <p className="text-sm font-medium text-secondbase-color">{label}</p>}
    </div>
  );
};

export default ShieldLoader;
