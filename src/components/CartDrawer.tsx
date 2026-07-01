"use client";

import { useEffect } from "react";
import { X, ShoppingCart, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/data/products";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, totalPrice, totalItems } =
    useCartStore();

  // lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />
          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-charcoal border-l border-border-subtle flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border-subtle">
              <div className="flex items-center gap-2">
                <ShoppingCart size={18} className="text-accent-red" />
                <h2 className="font-semibold text-lg">
                  Cart <span className="text-muted text-sm font-normal">({totalItems()} items)</span>
                </h2>
              </div>
              <button onClick={closeCart} className="hover:text-accent-red transition">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-muted gap-3">
                  <ShoppingCart size={40} className="opacity-30" />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex gap-3 p-3 bg-charcoal-light rounded-xl border border-border-subtle">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.image} alt={product.name} className="h-18 w-18 rounded-lg object-cover bg-background shrink-0 w-16 h-16" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-accent-red font-semibold">{product.brand}</p>
                      <p className="text-sm font-medium leading-snug line-clamp-2">{product.name}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-border-subtle rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQty(product.id, quantity - 1)}
                            className="px-2 py-1 text-sm hover:bg-accent-red hover:text-white transition"
                          >−</button>
                          <span className="px-3 text-sm">{quantity}</span>
                          <button
                            onClick={() => updateQty(product.id, quantity + 1)}
                            className="px-2 py-1 text-sm hover:bg-accent-red hover:text-white transition"
                          >+</button>
                        </div>
                        <span className="font-bold text-sm">{formatPrice(product.price * quantity)}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="text-muted hover:text-accent-red transition self-start mt-1"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border-subtle px-6 py-5 space-y-4">
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span className="text-accent-red">{formatPrice(totalPrice())}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="block w-full text-center bg-accent-red hover:bg-accent-red-dark text-white font-semibold py-3 rounded-xl transition"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="block w-full text-center border border-border-subtle hover:border-foreground text-foreground py-3 rounded-xl text-sm transition"
                >
                  View Full Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
