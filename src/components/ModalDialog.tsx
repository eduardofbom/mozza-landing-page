import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  labelledBy: string;
  closeLabel: string;
  children: ReactNode;
  maxWidthClass?: string;
}

/**
 * Accessible modal built on native <dialog> + showModal() + closedby="any",
 * with Safari light-dismiss fallback and pure CSS scroll containment
 * (following Modern Web Guidance).
 */
export function ModalDialog({
  isOpen,
  onClose,
  labelledBy,
  closeLabel,
  children,
  maxWidthClass = 'max-w-2xl',
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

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
            className="absolute top-3.5 right-3.5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-washi/15 bg-sumi/80 text-washi/85 backdrop-blur-md transition hover:border-kintsugi/50 hover:text-kintsugi focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kintsugi"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
          {children}
        </div>
      ) : null}
    </dialog>
  );
}
