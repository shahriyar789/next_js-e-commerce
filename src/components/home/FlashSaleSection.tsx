"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Zap } from "lucide-react";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function getEndTime() {
  const d = new Date();
  d.setHours(d.getHours() + 8, 0, 0, 0);
  return d.getTime();
}

const END_TIME = getEndTime();

export function FlashSaleSection() {
  const saleProducts = products.filter((p) => p.isFlashSale);
  const [timeLeft, setTimeLeft] = useState({ h: "08", m: "00", s: "00" });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, END_TIME - Date.now());
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft({ h: pad(h), m: pad(m), s: pad(s) });
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="bg-charcoal border-y border-border-subtle py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-accent-red rounded-lg p-2">
              <Zap size={20} className="text-white" fill="white" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-accent-red font-bold">Limited Time</span>
              <h2 className="text-2xl md:text-3xl font-black">Flash Sale</h2>
            </div>
          </div>
          {/* Countdown */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted font-medium">Ends in</span>
            {[timeLeft.h, timeLeft.m, timeLeft.s].map((unit, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="bg-background border border-border-subtle rounded-lg px-3 py-2 text-center min-w-12">
                  <motion.span
                    key={unit}
                    initial={{ y: -8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-xl font-black tabular-nums block"
                  >
                    {unit}
                  </motion.span>
                  <span className="text-[10px] text-muted uppercase">
                    {["HRS", "MIN", "SEC"][i]}
                  </span>
                </div>
                {i < 2 && <span className="text-accent-red font-black text-lg">:</span>}
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {saleProducts.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
