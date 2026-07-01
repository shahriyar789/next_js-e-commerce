"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart";

export default function SuccessPage() {
  const clearCart = useCartStore((s) => s.clearCart);
  useEffect(() => { clearCart(); }, [clearCart]);

  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="mx-auto h-20 w-20 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-6"
      >
        <CheckCircle size={40} className="text-emerald-500" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h1 className="text-3xl font-black">Order Confirmed!</h1>
        <p className="text-muted mt-3 leading-relaxed">
          Your order has been placed successfully. A confirmation email is on its way with your order details and tracking info.
        </p>
        <div className="mt-4 bg-charcoal border border-border-subtle rounded-xl p-4 text-sm text-muted">
          🚗 Estimated delivery: <strong className="text-foreground">3–5 business days</strong>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 bg-accent-red text-white font-bold px-7 py-3.5 rounded-xl hover:bg-accent-red-dark transition"
          >
            Continue Shopping <ArrowRight size={16} />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 border border-border-subtle text-foreground font-bold px-7 py-3.5 rounded-xl hover:border-foreground transition"
          >
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
