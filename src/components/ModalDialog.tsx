import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { getNextScrollTop, hasMoreContentBelow } from '../utils/scrollIndicator';

interface ModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  labelledBy: string;
  closeLabel: string;
  scrollMoreLabel?: string;
  scrollResetKey?: string | number;
  children: ReactNode;
  maxWidthClass?: string;
}

/**
 * Accessible modal built on native <dialog> + showModal() + closedby="any",
 * with Safari light-dismiss fallback, pure CSS scroll containment
 * (Modern Web Guidance), and a unified bottom scroll affordance
 * (soft fade gradient + clickable minimalist gold chevron) across all modals.
 */
export function ModalDialog({
  isOpen,
  onClose,
  labelledBy,
  closeLabel,
  scrollMoreLabel = 'Rolar para ver mais conteúdo',
  scrollResetKey,
  children,
  maxWidthClass = 'max-w-2xl',
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const contentWrapperRef = useRef<HTMLDivElement>(null);
  const [hasMoreBelow, setHasMoreBelow] = useState(false);

  const updateScrollIndicator = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) {
      setHasMoreBelow(false);
      return;
    }
    setHasMoreBelow(
      hasMoreContentBelow(el.scrollTop, el.clientHeight, el.scrollHeight),
    );
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    } else if (!isOpen && dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Mandatory fallback for browsers without native closedby="any" (e.g. Safari)
    const supportsClosedBy =
      typeof HTMLDialogElement !== 'undefined' &&
      'closedBy' in HTMLDialogElement.prototype;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInsideDialog =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;

      if (!isInsideDialog) {
        dialog.close();
      }
    };

    if (!supportsClosedBy) {
      dialog.addEventListener('click', handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener('click', handleBackdropClick);
      }
    };
  }, [onClose]);

  // Reset scroll to top when key changes (e.g., cross-pairing navigation)
  useEffect(() => {
    if (!isOpen) return;
    const scroller = scrollContainerRef.current;
    if (scroller) {
      scroller.scrollTop = 0;
    }
    const rafId = requestAnimationFrame(updateScrollIndicator);
    return () => cancelAnimationFrame(rafId);
  }, [isOpen, scrollResetKey, updateScrollIndicator]);

  // Track scroll position and dynamic content/viewport resizes
  useEffect(() => {
    if (!isOpen) {
      setHasMoreBelow(false);
      return;
    }

    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    const rafId = requestAnimationFrame(updateScrollIndicator);

    scroller.addEventListener('scroll', updateScrollIndicator, { passive: true });
    window.addEventListener('resize', updateScrollIndicator);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateScrollIndicator);
      resizeObserver.observe(scroller);
      if (contentWrapperRef.current) {
        resizeObserver.observe(contentWrapperRef.current);
      }
    }

    return () => {
      cancelAnimationFrame(rafId);
      scroller.removeEventListener('scroll', updateScrollIndicator);
      window.removeEventListener('resize', updateScrollIndicator);
      resizeObserver?.disconnect();
    };
  }, [isOpen, updateScrollIndicator]);

  const handleScrollDown = () => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    const nextTop = getNextScrollTop(
      scroller.scrollTop,
      scroller.clientHeight,
      scroller.scrollHeight,
    );

    if (typeof scroller.scrollTo === 'function') {
      scroller.scrollTo({ top: nextTop, behavior: 'smooth' });
    } else {
      scroller.scrollTop = nextTop;
    }
  };

  const closedByProp = { closedby: 'any' } as Record<string, string>;

  return (
    <dialog
      ref={dialogRef}
      {...closedByProp}
      aria-labelledby={labelledBy}
      className={`w-[94vw] ${maxWidthClass} overflow-visible bg-transparent p-0 text-washi focus:outline-none`}
    >
      {isOpen ? (
        <div className="relative overflow-hidden rounded-2xl border border-washi/12 bg-basalt shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="absolute top-3.5 right-3.5 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-washi/15 bg-sumi/80 text-washi/85 backdrop-blur-md transition hover:border-kintsugi/50 hover:text-kintsugi focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kintsugi"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            ref={scrollContainerRef}
            data-testid="modal-scroll-container"
            className="mozza-scroll max-h-[88dvh] overflow-y-auto"
          >
            <div ref={contentWrapperRef}>{children}</div>
          </div>

          {/* Bottom scroll affordance: soft gradient + floating clickable minimalist gold chevron */}
          <div
            data-testid="modal-scroll-indicator"
            aria-hidden={!hasMoreBelow}
            className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-20 items-end justify-center bg-gradient-to-t from-basalt via-basalt/80 to-transparent pb-2.5 transition-opacity duration-300 ${
              hasMoreBelow ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <button
              type="button"
              onClick={handleScrollDown}
              aria-label={scrollMoreLabel}
              tabIndex={hasMoreBelow ? 0 : -1}
              className={`inline-flex items-center justify-center p-2 text-kintsugi transition hover:text-kintsugi-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kintsugi ${
                hasMoreBelow ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
              }`}
            >
              <ChevronDown
                className="animate-mozza-float-down h-5 w-5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
