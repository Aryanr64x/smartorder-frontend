"use client";
import { useCart } from "./CartContext";
import { MenuItem, formatPrice } from "../interfaces";

// The standard Indian veg / non-veg mark: a dot in a square, green or red.
export function VegMark({ veg }: { veg?: boolean }) {
  if (veg === undefined || veg === null) return null;
  const color = veg ? "border-green-600" : "border-red-600";
  const dot = veg ? "bg-green-600" : "bg-red-600";
  return (
    <span
      title={veg ? "Veg" : "Non-veg"}
      className={`inline-flex w-3.5 h-3.5 border-[1.5px] rounded-[3px] items-center justify-center flex-shrink-0 ${color}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
    </span>
  );
}

export default function MenuItemButtons({ items }: { items: MenuItem[] }) {
  const { addToCart, removeOne, cart } = useCart();

  const getQty = (id: number) => cart.find((i) => i.id === id)?.quantity ?? 0;

  return (
    <div className="flex flex-col gap-2 w-full max-w-sm">
      {items.map((item) => {
        const qty = getQty(item.id);
        const hasPrice = item.price !== undefined && item.price !== null;
        return (
          <div
            key={item.id}
            className={`flex items-center gap-3 bg-white rounded-2xl pl-3.5 pr-2.5 py-2.5 border shadow-sm transition-all duration-200
              ${qty > 0 ? "border-orange-400 shadow-orange-100" : "border-orange-100 hover:border-orange-300"}`}
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <VegMark veg={item.vegnonveg} />
                <p className="text-gray-900 font-semibold text-sm truncate">{item.name}</p>
              </div>
              {item.description && (
                <p className="text-gray-400 text-xs truncate mt-0.5">{item.description}</p>
              )}
              {hasPrice && (
                <p className="text-orange-600 font-bold text-sm mt-1">{formatPrice(Number(item.price))}</p>
              )}
            </div>

            {qty === 0 ? (
              <button
                onClick={() => addToCart(item)}
                className="flex-shrink-0 bg-orange-50 border-2 border-orange-400 text-orange-600 text-xs font-extrabold tracking-wide px-4 py-1.5 rounded-xl hover:bg-orange-500 hover:text-white hover:border-orange-500 active:scale-95 transition-all"
              >
                ADD
              </button>
            ) : (
              <div className="flex-shrink-0 flex items-center bg-orange-500 rounded-xl shadow-md shadow-orange-500/25 overflow-hidden">
                <button
                  onClick={() => removeOne(item.id)}
                  aria-label={`Remove one ${item.name}`}
                  className="w-8 h-8 text-white font-bold text-lg flex items-center justify-center hover:bg-orange-600 transition-colors leading-none"
                >−</button>
                <span className="w-5 text-center text-white font-bold text-sm">{qty}</span>
                <button
                  onClick={() => addToCart(item)}
                  aria-label={`Add one ${item.name}`}
                  className="w-8 h-8 text-white font-bold text-lg flex items-center justify-center hover:bg-orange-600 transition-colors leading-none"
                >+</button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
