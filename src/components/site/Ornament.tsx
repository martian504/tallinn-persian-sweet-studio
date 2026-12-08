import { cn } from "@/lib/utils";

/** An eight-pointed star, the building block of Persian tilework. */
export function Star8({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("relative inline-flex size-3 shrink-0 items-center justify-center", className)}
    >
      <span className="absolute inset-0 border border-brass" />
      <span className="absolute inset-0 rotate-45 border border-brass" />
      <span className="size-1 rounded-full bg-primary" />
    </span>
  );
}

// A small divider with an eight-pointed star at its centre, echoing Persian tile geometry.
export function Ornament({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center justify-center gap-5", className)}>
      <span className="h-px w-14 bg-current opacity-25" />
      <Star8 className="size-3.5" />
      <span className="h-px w-14 bg-current opacity-25" />
    </div>
  );
}
