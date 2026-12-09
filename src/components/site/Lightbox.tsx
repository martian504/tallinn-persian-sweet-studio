import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, type KeyboardEvent, type MouseEvent, type TouchEvent } from "react";
import { useI18n } from "@/i18n/use-i18n";

const controlClass =
  "inline-flex size-12 items-center justify-center rounded-full bg-chocolate/60 text-cream transition-colors hover:bg-chocolate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream";

/**
 * Full-screen photograph viewer. Pictures are shown whole at their own resolution, never cropped.
 * Closes with the X, Escape, a click outside the picture or a swipe down; arrows and sideways
 * swipes move between pictures.
 */
export function Lightbox({
  images,
  index,
  onIndexChange,
  onClose,
}: {
  images: { url: string; alt: string }[];
  /** Which picture is open; null when the viewer is closed. */
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const g = t.product.gallery;
  const touch = useRef<{ x: number; y: number } | null>(null);
  const current = index === null ? undefined : images[index];
  const many = images.length > 1;

  function step(by: number) {
    if (index === null || !many) return;
    onIndexChange((index + by + images.length) % images.length);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  // A click on the dark area around the picture closes the viewer.
  function onBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) onClose();
  }

  function onTouchStart(event: TouchEvent) {
    const first = event.touches[0];
    touch.current = event.touches.length === 1 && first ? { x: first.clientX, y: first.clientY } : null;
  }

  function onTouchEnd(event: TouchEvent) {
    const start = touch.current;
    const end = event.changedTouches[0];
    touch.current = null;
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onClose();
  }

  return (
    <Dialog.Root open={current !== undefined} onOpenChange={(open) => (open ? undefined : onClose())}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-chocolate" />
        <Dialog.Content
          aria-describedby={undefined}
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="fixed inset-0 z-[70] outline-hidden"
        >
          <Dialog.Title className="sr-only">{g.title}</Dialog.Title>
          <div
            onClick={onBackdropClick}
            className="flex size-full items-center justify-center px-3 py-16 sm:px-20"
          >
            {current ? (
              <img
                key={current.url}
                src={current.url}
                alt={current.alt}
                data-lightbox-image
                className="max-h-full max-w-full object-contain"
              />
            ) : null}
          </div>

          <Dialog.Close className={`${controlClass} absolute right-3 top-3 sm:right-5 sm:top-5`}>
            <X className="size-5" aria-hidden />
            <span className="sr-only">{g.close}</span>
          </Dialog.Close>

          {many ? (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                className={`${controlClass} absolute bottom-3 left-3 sm:bottom-auto sm:left-5 sm:top-1/2 sm:-translate-y-1/2`}
              >
                <ChevronLeft className="size-5" aria-hidden />
                <span className="sr-only">{g.previous}</span>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className={`${controlClass} absolute bottom-3 right-3 sm:bottom-auto sm:right-5 sm:top-1/2 sm:-translate-y-1/2`}
              >
                <ChevronRight className="size-5" aria-hidden />
                <span className="sr-only">{g.next}</span>
              </button>
              <p
                aria-live="polite"
                className="eyebrow pointer-events-none absolute inset-x-0 bottom-7 text-center text-cream/80"
              >
                {g.count
                  .replace("{current}", String((index ?? 0) + 1))
                  .replace("{total}", String(images.length))}
              </p>
            </>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
