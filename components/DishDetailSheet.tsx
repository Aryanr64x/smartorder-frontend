"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { MenuItem } from "../interfaces";
import { DishHero } from "./DishImage";
import { DishDetailBody } from "./DishDetails";

/** Bottom sheet with one dish's photo and details, opened by tapping a card. */
export default function DishDetailSheet({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dish-sheet-title"
        className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl"
      >
        {/* min height keeps the close button clear of the title when there's no photo */}
        <div className="relative min-h-[3.75rem]">
          <DishHero item={item} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 w-11 h-11 rounded-full bg-white/95 shadow flex items-center justify-center text-gray-700 hover:bg-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <DishDetailBody item={item} titleId="dish-sheet-title" />
      </div>
    </div>,
    document.body
  );
}
