"use client";
import { useCallback, useState } from "react";
import { MenuItem, formatPrice } from "../interfaces";
import { VegMark } from "./VegMark";
import { DishThumb, GlobeIcon, hasLibraryPhoto } from "./DishImage";
import DishDetailSheet from "./DishDetailSheet";
import QuantityControl from "./QuantityControl";
import { useCart } from "./CartContext";

// Re-exported so existing imports (CartDrawer) keep working.
export { VegMark };

export default function MenuItemButtons({ items }: { items: MenuItem[] }) {
  const [openItem, setOpenItem] = useState<MenuItem | null>(null);
  const close = useCallback(() => setOpenItem(null), []);
  const anyLibraryPhoto = items.some(hasLibraryPhoto);

  return (
    <div className="flex flex-col gap-2 w-full max-w-sm">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} onOpen={() => setOpenItem(item)} />
      ))}

      {anyLibraryPhoto && (
        <p className="flex items-center gap-1.5 text-[11px] text-gray-500 pl-1">
          <span className="w-4 h-4 rounded-full bg-black/75 text-white flex items-center justify-center flex-shrink-0">
            <GlobeIcon size={10} />
          </span>
          Representative photo — your dish may look different
        </p>
      )}

      {openItem && <DishDetailSheet item={openItem} onClose={close} />}
    </div>
  );
}

function MenuCard({ item, onOpen }: { item: MenuItem; onOpen: () => void }) {
  const { cart } = useCart();
  const inCart = cart.some((i) => i.id === item.id);
  const hasPrice = item.price !== undefined && item.price !== null;
  return (
    <div className={`flex items-center gap-3 bg-white rounded-2xl p-2 pr-2.5 border shadow-sm transition-colors
      ${inCart ? "border-orange-400 shadow-orange-100" : "border-orange-100 hover:border-orange-300"}`}>
      <DishThumb item={item} onClick={onOpen} />

      {/* Tapping the text opens the same detail sheet, for dishes without a photo too. */}
      <button type="button" onClick={onOpen} className="flex-1 min-w-0 text-left pl-1.5 py-0.5">
        <span className="flex items-center gap-1.5">
          <VegMark veg={item.vegnonveg} />
          <span className="text-gray-900 font-semibold text-sm truncate">{item.name}</span>
        </span>
        {item.description && (
          <span className="block text-gray-500 text-xs truncate mt-0.5">{item.description}</span>
        )}
        {hasPrice && (
          <span className="block text-orange-700 font-bold text-sm mt-1">{formatPrice(Number(item.price))}</span>
        )}
      </button>

      <QuantityControl item={item} />
    </div>
  );
}
