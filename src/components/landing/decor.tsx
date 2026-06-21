import { cn } from "@/lib/utils";

export function NoiseOverlay({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-soft-light noise-overlay",
        className
      )}
    />
  );
}

export function DotGrid({
  className,
  fine,
}: {
  className?: string;
  fine?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0",
        fine ? "bg-dot-grid-fine" : "bg-dot-grid",
        className
      )}
    />
  );
}

export function GridLines({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 bg-grid-lines", className)}
    />
  );
}

export function FloatingOrb({
  className,
  color = "rgba(99,102,241,0.18)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl animate-float-slow",
        className
      )}
      style={{ background: color }}
    />
  );
}
