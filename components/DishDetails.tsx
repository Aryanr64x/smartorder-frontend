"use client";
import type { MenuItem } from "../interfaces";
import { formatPrice } from "../interfaces";
import { VegMark } from "./VegMark";
import { DishHero, GlobeIcon, hasLibraryPhoto } from "./DishImage";
import QuantityControl from "./QuantityControl";

/** Everything below a dish's photo: web-photo note, name, price, description, ADD.
 *  Shared by the tap-to-open sheet and the inline card for "tell me about…" replies. */
export function DishDetailBody({ item, titleId }: { item: MenuItem; titleId?: string }) {
  const hasPrice = item.price !== undefined && item.price !== null;
  return (
    <>
      {hasLibraryPhoto(item) && (
        <p className="flex items-start gap-2 px-4 py-2.5 bg-stone-100 text-stone-700 text-xs leading-snug">
          <GlobeIcon size={14} className="mt-px flex-shrink-0" />
          This photo is a representative image, not from this restaurant&apos;s kitchen. Your dish may look a little different.
        </p>
      )}

      <div className="px-4 pt-3.5 pb-4 flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <VegMark veg={item.vegnonveg} />
            <h3 id={titleId} className="text-base font-extrabold text-gray-900 leading-tight">{item.name}</h3>
          </div>
          {hasPrice && (
            <span className="text-base font-extrabold text-orange-700 flex-shrink-0">{formatPrice(Number(item.price))}</span>
          )}
        </div>

        {item.description && (
          <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
        )}

        <div className="flex justify-end pt-1">
          <QuantityControl item={item} size="lg" />
        </div>
      </div>
    </>
  );
}

/** Inline card shown in the chat when the waiter answers about one dish. */
export function DishDetailCard({ item }: { item: MenuItem }) {
  return (
    <div className="w-full max-w-sm bg-white rounded-2xl border border-orange-100 shadow-sm overflow-hidden">
      <DishHero item={item} />
      <DishDetailBody item={item} />
    </div>
  );
}
