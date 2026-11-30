"use client";
import { useCart } from "./CartContext";
import type { MenuItem } from "../interfaces";

/** ADD button, turning into − qty + once the dish is in the cart. */
export default function QuantityControl({ item, size = "sm" }: { item: MenuItem; size?: "sm" | "lg" }) {
  const { addToCart, removeOne, cart } = useCart();
  const qty = cart.find((i) => i.id === item.id)?.quantity ?? 0;
  const lg = size === "lg";

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => addToCart(item)}
        className={`flex-shrink-0 bg-orange-50 border-2 border-orange-400 text-orange-700 font-extrabold tracking-wide rounded-xl hover:bg-orange-500 hover:text-white hover:border-orange-500 active:scale-95 transition-all
          ${lg ? "h-12 px-8 text-sm" : "px-4 py-1.5 text-xs"}`}
      >
        ADD
      </button>
    );
  }

  const btn = `${lg ? "w-12 h-12 text-xl" : "w-8 h-8 text-lg"} text-white font-bold flex items-center justify-center hover:bg-orange-600 transition-colors leading-none`;
  return (
    <div className="flex-shrink-0 flex items-center bg-orange-500 rounded-xl shadow-md shadow-orange-500/25 overflow-hidden">
      <button type="button" onClick={() => removeOne(item.id)} aria-label={`Remove one ${item.name}`} className={btn}>−</button>
      <span className={`${lg ? "w-8 text-base" : "w-5 text-sm"} text-center text-white font-bold`} aria-live="polite">{qty}</span>
      <button type="button" onClick={() => addToCart(item)} aria-label={`Add one ${item.name}`} className={btn}>+</button>
    </div>
  );
}
