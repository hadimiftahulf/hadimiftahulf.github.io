"use client";

import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function useAccessibleModal(
  isOpen: boolean,
  onClose: () => void,
  dialogRef: RefObject<HTMLDivElement | null>,
  initialFocusRef: RefObject<HTMLButtonElement | null>,
  onArrowKey?: (direction: "prev" | "next") => void
) {
  const onCloseRef = useRef(onClose);
  const onArrowRef = useRef(onArrowKey);

  useEffect(() => {
    onCloseRef.current = onClose;
    onArrowRef.current = onArrowKey;
  });

  useEffect(() => {
    if (!isOpen) return;

    const previousActive = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const appShell = document.getElementById("app-shell") as
      | (HTMLElement & { inert: boolean })
      | null;
    if (appShell) {
      appShell.inert = true;
      appShell.setAttribute("aria-hidden", "true");
    }

    initialFocusRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => {
          const style = window.getComputedStyle(el);
          return style.display !== "none" && style.visibility !== "hidden";
        });

        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      if (event.key === "ArrowRight") {
        onArrowRef.current?.("next");
      } else if (event.key === "ArrowLeft") {
        onArrowRef.current?.("prev");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (appShell) {
        appShell.inert = false;
        appShell.removeAttribute("aria-hidden");
      }
      window.removeEventListener("keydown", handleKeyDown);
      if (previousActive && document.body.contains(previousActive)) {
        previousActive.focus({ preventScroll: true });
      }
    };
  }, [isOpen, dialogRef, initialFocusRef]);
}
