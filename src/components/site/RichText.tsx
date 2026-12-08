import type { ReactNode } from "react";
import { site } from "@/content/site";

const linkClass = "text-primary underline underline-offset-4";

/** Renders copy that may hold [label](url) links and the {instagram} placeholder. */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)|\{instagram\}/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    const [whole, label, href] = match;
    parts.push(
      <a
        key={index}
        href={href ?? site.instagramUrl}
        target="_blank"
        rel="noreferrer"
        className={linkClass}
      >
        {label ?? `@${site.instagramHandle}`}
      </a>,
    );
    last = index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
