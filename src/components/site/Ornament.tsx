import { cn } from "@/lib/utils";

// A small divider with a diamond at its centre, echoing Persian tile geometry.
export function Ornament({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center justify-center gap-4", className)}>
      <span className="h-px w-14 bg-current opacity-25" />
      <span className="relative flex size-3 items-center justify-center">
        <span className="absolute size-3 rotate-45 border border-saffron" />
        <span className="size-1 rotate-45 bg-saffron" />
      </span>
      <span className="h-px w-14 bg-current opacity-25" />
    </div>
  );
}
