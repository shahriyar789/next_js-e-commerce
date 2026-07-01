"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CreditCard, Truck, Package, ArrowRight, Lock } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/data/products";

const schema = z.object({
  email: z.string().email("Invalid email"),
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  address: z.string().min(5, "Enter full address"),
  city: z.string().min(1, "Required"),
  state: z.string().min(1, "Required"),
  zip: z.string().min(3, "Required"),
  country: z.string().min(1, "Required"),
  paymentMethod: z.enum(["stripe", "cod"]),
});

type FormData = z.infer<typeof schema>;

export default function CheckoutPage() {
  const { items, totalPrice } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { paymentMethod: "stripe", country: "US" },
  });

  const paymentMethod = watch("paymentMethod");
  const subtotal = totalPrice();
  const shipping = subtotal >= 9900 ? 0 : 999;
  const total = subtotal + shipping;

  async function onSubmit(data: FormData) {
    if (data.paymentMethod === "stripe") {
      setLoading(true);
      try {
        const res = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
          }),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error);
        window.location.href = json.url;
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error");
        setLoading(false);
      }
    } else {
      // COD: redirect to success
      window.location.href = "/success?cod=1";
    }
  }

  const field = (label: string, name: keyof FormData, type = "text", placeholder = "") => (
    <div>
      <label className="text-xs text-muted font-medium block mb-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name)}
        className="w-full bg-background border border-border-subtle rounded-xl px-4 py-3 text-sm outline-none focus:border-accent-red transition"
      />
      {errors[name] && <p className="text-xs text-accent-red mt-1">{errors[name]?.message}</p>}
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black mb-8">Checkout</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Contact */}
            <section className="bg-charcoal border border-border-subtle rounded-2xl p-6 space-y-4">
              <h2 className="font-black flex items-center gap-2"><Truck size={16} className="text-accent-red" /> Shipping Information</h2>
              {field("Email", "email", "email", "you@example.com")}
              <div className="grid grid-cols-2 gap-3">
                {field("First Name", "firstName")}
                {field("Last Name", "lastName")}
              </div>
              {field("Address", "address", "text", "123 Street Ave")}
              <div className="grid grid-cols-2 gap-3">
                {field("City", "city")}
                {field("State / Province", "state")}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {field("ZIP / Postal Code", "zip")}
                {field("Country", "country")}
              </div>
            </section>

            {/* Payment method */}
            <section className="bg-charcoal border border-border-subtle rounded-2xl p-6 space-y-4">
              <h2 className="font-black flex items-center gap-2"><CreditCard size={16} className="text-accent-red" /> Payment Method</h2>
              {(["stripe", "cod"] as const).map((method) => (
                <label key={method} className={`flex items-center gap-3 border rounded-xl p-4 cursor-pointer transition ${paymentMethod === method ? "border-accent-red bg-accent-red/5" : "border-border-subtle hover:border-muted"}`}>
                  <input type="radio" value={method} {...register("paymentMethod")} className="accent-accent-red" />
                  <span className="text-sm font-semibold">
                    {method === "stripe" ? "💳 Pay with Stripe (Card)" : "🚚 Cash on Delivery"}
                  </span>
                </label>
              ))}
            </section>

            {error && <p className="text-sm text-accent-red bg-accent-red/10 border border-accent-red/30 rounded-xl p-3">{error}</p>}

            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              disabled={loading || items.length === 0}
              className="w-full bg-accent-red hover:bg-accent-red-dark text-white font-black py-4 rounded-xl transition disabled:opacity-60 flex items-center justify-center gap-2 text-base"
            >
              <Lock size={16} />
              {loading ? "Processing…" : `Place Order · ${formatPrice(total)}`}
              <ArrowRight size={16} />
            </motion.button>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-28 bg-charcoal border border-border-subtle rounded-2xl p-6 space-y-4">
              <h2 className="font-black flex items-center gap-2"><Package size={16} className="text-accent-red" /> Order Summary</h2>
              <div className="space-y-3 max-h-72 overflow-y-auto scrollbar-hide">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex gap-3">
                    <div className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={product.image} alt={product.name} className="h-14 w-14 rounded-lg object-cover bg-charcoal-light" />
                      <span className="absolute -top-1.5 -right-1.5 h-5 w-5 bg-accent-red text-white text-[10px] font-bold rounded-full flex items-center justify-center">{quantity}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium leading-snug line-clamp-2">{product.name}</p>
                      <p className="text-xs text-muted">{product.brand}</p>
                    </div>
                    <span className="text-sm font-bold">{formatPrice(product.price * quantity)}</span>
                  </div>
                ))}
              </div>
              <hr className="border-border-subtle" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between text-muted"><span>Shipping</span><span>{shipping === 0 ? <span className="text-emerald-500">Free</span> : formatPrice(shipping)}</span></div>
              </div>
              <hr className="border-border-subtle" />
              <div className="flex justify-between font-black text-lg">
                <span>Total</span><span className="text-accent-red">{formatPrice(total)}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <Lock size={11} /> Secured by Stripe. Your data is safe.
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
