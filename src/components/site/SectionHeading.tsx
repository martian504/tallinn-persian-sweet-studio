import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "center",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow text-primary">{eyebrow}</p> : null}
      <Tag
        className={cn(
          "mt-4 text-balance",
          Tag === "h1"
            ? "text-5xl leading-[1.05] sm:text-6xl"
            : "text-4xl leading-tight sm:text-5xl",
        )}
      >
        {title}
      </Tag>
      {children ? (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {children}
        </p>
      ) : null}
    </div>
  );
}
