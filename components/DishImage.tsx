"use client";
import { useEffect, useState } from "react";
import type { MenuItem } from "../interfaces";

const PLACEHOLDER = "/dish-placeholder.svg";
// Dishes without a photo show a placeholder in development, so the layout can
// be checked before real photos exist. Production shows no image at all for
// them (no empty boxes) unless NEXT_PUBLIC_DISH_PLACEHOLDERS=true.
const SHOW_PLACEHOLDERS = process.env.NEXT_PUBLIC_DISH_PLACEHOLDERS
  ? process.env.NEXT_PUBLIC_DISH_PLACEHOLDERS === "true"
  : process.env.NODE_ENV !== "production";

interface ResolvedImage {
  src: string;
  isPlaceholder: boolean;
  isLibrary: boolean; // generic photo of the dish, not this restaurant's
}



/** Which image to show for a dish, or null for none. Falls back to the
 *  placeholder (or nothing) if the real photo fails to load. */
export function useDishImage(item: MenuItem): [ResolvedImage | null, () => void] {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [item.image_url]);

  const url = !failed && item.image_url ? item.image_url : null;
  if (url) {
    return [{ src: url, isPlaceholder: false, isLibrary: item.image_source === "library" }, () => setFailed(true)];
  }
  if (SHOW_PLACEHOLDERS) {
    return [{ src: PLACEHOLDER, isPlaceholder: true, isLibrary: false }, () => {}];
  }
  return [null, () => {}];
}

export function hasLibraryPhoto(item: MenuItem) {
  return Boolean(item.image_url) && item.image_source === "library";
}

export function GlobeIcon({ size = 12, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18" />
      <path d="M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

/** Square thumbnail for list cards. Renders nothing when the dish has no image. */
export function DishThumb({ item, onClick }: { item: MenuItem; onClick: () => void }) {
  const [img, onError] = useDishImage(item);
  if (!img) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Photo and details for ${item.name}${img.isLibrary ? " (representative photo)" : ""}`}
      className="relative flex-shrink-0 w-[72px] h-[72px] rounded-xl overflow-hidden bg-orange-50 active:scale-95 transition-transform"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img.src} alt="" loading="lazy" onError={onError} className="w-full h-full object-cover" />
      {img.isLibrary && (
        <span className="absolute left-1 bottom-1 w-5 h-5 rounded-full bg-black/75 text-white flex items-center justify-center">
          <GlobeIcon size={12} />
        </span>
      )}
    </button>
  );
}

/** Wide photo for the dish detail sheet. Renders nothing when there's no image. */
export function DishHero({ item }: { item: MenuItem }) {
  const [img, onError] = useDishImage(item);
  if (!img) return null;
  return (
    <div className="relative w-full aspect-[16/10] bg-orange-50">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img.src}
        alt={img.isPlaceholder ? "" : img.isLibrary ? `Representative photo of ${item.name}` : item.name}
        onError={onError}
        className="w-full h-full object-cover"
      />
      {img.isLibrary && (
        <span className="absolute left-3 top-3 h-7 pl-2 pr-2.5 rounded-full bg-black/75 text-white text-xs font-bold flex items-center gap-1.5">
          <GlobeIcon size={14} />
          Representative photo
        </span>
      )}
      {img.isPlaceholder && (
        <span className="absolute left-3 top-3 h-7 px-2.5 rounded-full bg-white/90 text-orange-800 text-xs font-semibold flex items-center">
          Photo coming soon
        </span>
      )}
    </div>
  );
}
