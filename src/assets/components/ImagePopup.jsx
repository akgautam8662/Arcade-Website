import { useEffect, useRef, useState } from "react";

const MAX_TIMEOUT = 2_147_000_000;

function getExpirationEnd(expirationDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(expirationDate);

  if (!match) {
    throw new Error('expirationDate must use the "YYYY-MM-DD" format.');
  }

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error("expirationDate must be a valid calendar date.");
  }

  date.setUTCDate(date.getUTCDate() + 1);
  return date.getTime();
}

export default function ImagePopup({
  imageUrl,
  expirationDate = "2026-01-03",
  altText = "Announcement image",
  closeOnBackdrop = true,
}) {
  if (typeof imageUrl !== "string" || imageUrl.trim() === "") {
    throw new Error("ImagePopup requires a non-empty imageUrl.");
  }

  const expirationEnd = getExpirationEnd(expirationDate);
  const imageAlt =
    typeof altText === "string" && altText.trim()
      ? altText.trim()
      : "Announcement image";
  const [isOpen, setIsOpen] = useState(() => Date.now() < expirationEnd);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    let timeoutId;
    const checkExpiration = () => {
      const remaining = expirationEnd - Date.now();

      if (remaining <= 0) {
        setIsOpen(false);
        return;
      }

      timeoutId = window.setTimeout(
        checkExpiration,
        Math.min(remaining, MAX_TIMEOUT),
      );
    };

    checkExpiration();
    return () => window.clearTimeout(timeoutId);
  }, [expirationEnd, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocusedElement = document.activeElement;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableElements = dialogRef.current.querySelectorAll(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement) {
        event.preventDefault();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedElement?.focus?.();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image announcement"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (closeOnBackdrop && event.target === event.currentTarget) {
          setIsOpen(false);
        }
      }}
    >
      <div className="relative max-h-[90vh] max-w-[94vw] overflow-hidden rounded-xl bg-white shadow-2xl sm:max-w-[min(90vw,64rem)]">
        <img
          src={imageUrl}
          alt={imageAlt}
          className="block max-h-[85vh] max-w-[94vw] object-contain sm:max-w-[min(90vw,64rem)]"
        />
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close image popup"
          onClick={() => setIsOpen(false)}
          className="absolute right-3 top-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-slate-950 shadow-lg ring-1 ring-black/10 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span aria-hidden="true" className="text-xl leading-none">
            &times;
          </span>
        </button>
      </div>
    </div>
  );
}
