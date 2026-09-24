"use client";
import { useState } from "react";
import axios from "axios";
import { useCart } from "./CartContext";
import { getTableId } from "../lib/session";
import { VegMark } from "./MenuItemButtons";
import { formatPrice } from "../interfaces";

const BASE = "http://localhost:8000";

export default function CartDrawer({ onClose }: { onClose: () => void }) {
  const { cart, addToCart, removeOne, removeAll, clearCart, totalItems, totalPrice } = useCart();
  const [ordering, setOrdering] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  const tableId = getTableId();

  const handleOrder = async () => {
    if (cart.length === 0) return;
    setOrdering(true);
    try {
      // Send id + quantity — backend resolves price, table's restaurant, inserts rows
      const res = await axios.post(`${BASE}/order`, {
        items: cart.map((i) => ({ id: i.id, name: i.name, quantity: i.quantity })),
        table_id: tableId,
      });
      setOrderId(res.data?.order_id ?? null);
      setOrdered(true);
      clearCart();
    } catch {
      alert("Failed to place order. Please try again.");
    } finally {
      setOrdering(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm" onClick={onClose} />

      <div className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col">

        {/* Header */}
        <div className="bg-orange-600 px-5 py-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛒</span>
            <div>
              <p className="text-white font-bold text-base leading-tight">Your Cart</p>
              <p className="text-orange-200 text-xs">{totalItems} item{totalItems !== 1 ? "s" : ""}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white hover:bg-orange-400 transition-colors"
          >
            ✕
          </button>
          
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 bg-orange-50">
          {ordered ? (
            <div className="flex flex-col items-center justify-center h-full gap-5 text-center px-2">
              {/* Animated success badge */}
              <div className="relative flex items-center justify-center">
                <span className="absolute inline-flex h-24 w-24 rounded-full bg-orange-400/30 animate-ping" />
                <div className="relative w-24 h-24 rounded-full bg-linear-to-br from-orange-400 to-orange-600 flex items-center justify-center text-5xl shadow-xl shadow-orange-500/30">
                  🧑‍🍳
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-orange-900 font-extrabold text-2xl">Sit tight!</p>
                <p className="text-orange-600 font-medium text-sm">Your order is being prepared 🍳</p>
              </div>

              {/* Order + table chips */}
              <div className="flex items-center gap-2">
                {orderId != null && (
                  <span className="bg-white border border-orange-200 text-orange-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    Order #{orderId}
                  </span>
                )}
                <span className="bg-white border border-orange-200 text-orange-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                  Table {tableId}
                </span>
              </div>

              {/* Preparing progress track */}
              <div className="w-full max-w-[220px] mt-1">
                <div className="flex justify-between text-[10px] font-semibold text-orange-400 uppercase tracking-wide mb-1.5">
                  <span className="text-orange-600">Placed</span>
                  <span>Preparing</span>
                  <span>Served</span>
                </div>
                <div className="h-1.5 bg-orange-100 rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-orange-500 rounded-full animate-pulse" />
                </div>
              </div>

              <button
                onClick={onClose}
                className="mt-3 bg-orange-500 text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-orange-600 active:scale-95 transition-all shadow-lg shadow-orange-500/25"
              >
                Order more 🍽️
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
              <span className="text-5xl opacity-50">🍽️</span>
              <p className="text-orange-800 font-semibold">Your cart is empty</p>
              <p className="text-orange-400 text-sm">Add items from the menu to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2.5">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-3.5 shadow-sm border border-orange-100"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <VegMark veg={item.vegnonveg} />
                          <p className="text-gray-900 font-semibold text-sm truncate">{item.name}</p>
                        </div>
                        <p className="text-gray-400 text-xs mt-0.5">{formatPrice(item.price)} each</p>
                      </div>
                      <p className="text-gray-900 font-bold text-sm flex-shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2.5">
                      <button
                        onClick={() => removeAll(item.id)}
                        className="text-xs text-gray-400 hover:text-red-500 transition-colors"
                      >Remove</button>
                      <div className="flex items-center bg-orange-500 rounded-xl shadow-sm overflow-hidden">
                        <button
                          onClick={() => removeOne(item.id)}
                          aria-label={`Remove one ${item.name}`}
                          className="w-8 h-8 text-white font-bold text-lg flex items-center justify-center hover:bg-orange-600 transition-colors leading-none"
                        >−</button>
                        <span className="w-6 text-center text-white font-bold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => addToCart(item)}
                          aria-label={`Add one ${item.name}`}
                          className="w-8 h-8 text-white font-bold text-lg flex items-center justify-center hover:bg-orange-600 transition-colors leading-none"
                        >+</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bill summary */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-orange-100">
                <p className="text-[11px] font-bold text-orange-600 uppercase tracking-wider mb-3">Bill details</p>
                <div className="space-y-1.5">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between gap-3 text-xs text-gray-500">
                      <span className="truncate">{item.name} × {item.quantity}</span>
                      <span className="flex-shrink-0 tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-dashed border-orange-200 mt-3 pt-3 flex justify-between items-baseline">
                  <span className="text-gray-900 font-bold text-sm">To pay</span>
                  <span className="text-gray-900 font-extrabold text-lg tabular-nums">{formatPrice(totalPrice)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {!ordered && cart.length > 0 && (
          <div className="px-4 py-4 bg-white border-t-2 border-orange-100 flex-shrink-0 space-y-2">
            <button
              onClick={handleOrder}
              disabled={ordering}
              className="w-full bg-orange-500 text-white font-bold pl-5 pr-4 py-3 rounded-2xl text-sm hover:bg-orange-600 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-orange-500/25 flex items-center justify-between"
            >
              <span className="flex flex-col items-start leading-tight">
                <span className="text-base font-extrabold tabular-nums">{formatPrice(totalPrice)}</span>
                <span className="text-[10px] font-semibold text-orange-100 uppercase tracking-wide">
                  {totalItems} item{totalItems !== 1 ? "s" : ""}
                </span>
              </span>
              <span>{ordering ? "Placing Order…" : "Place Order →"}</span>
            </button>
            <button
              onClick={clearCart}
              className="w-full text-orange-400 text-xs font-medium py-1 hover:text-orange-600 transition-colors"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}