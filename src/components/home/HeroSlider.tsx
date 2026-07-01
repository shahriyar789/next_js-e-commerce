"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    label: "New Arrival",
    title: "Performance Brake\nDisc Set",
    subtitle: "Slotted & Drilled — engineered for maximum stopping power on the track and the street.",
    cta: "Shop Brake Parts",
    href: "/shop?category=spare-parts",
    badge: "Save 25%",
    bg: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1400&q=80&auto=format&fit=crop",
    accent: "#e11d2e",
  },
  {
    id: 2,
    label: "Best Seller",
    title: "LED Headlight\nConversion Kit",
    subtitle: "6500K crystal white, 300% brighter than stock halogen — plug and play in 20 minutes.",
    cta: "Upgrade Lighting",
    href: "/shop?category=lighting",
    badge: "Flash Sale",
    bg: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&q=80&auto=format&fit=crop",
    accent: "#f59e0b",
  },
  {
    id: 3,
    label: "Premium Picks",
    title: "Carbon Fiber\nSteering Wheel",
    subtitle: "Race-inspired design meets everyday comfort — crafted for drivers who demand more.",
    cta: "Shop Interior",
    href: "/shop?category=car-interior",
    badge: "New Stock",
    bg: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=80&auto=format&fit=crop",
    accent: "#e11d2e",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);

  const slide = slides[current];

  return (
    <div className="relative h-[85vh] min-h-[520px] overflow-hidden bg-background">
      {/* Background image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={slide.bg} alt="" className="w-full h-full object-cover" />
          {/* Dark gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="mx-auto max-w-7xl px-6 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id + "text"}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs uppercase tracking-widest font-bold text-accent-red bg-accent-red/15 border border-accent-red/30 rounded-full px-3 py-1">
                  {slide.label}
                </span>
                <span className="text-xs font-semibold text-white/80 bg-white/10 border border-white/20 rounded-full px-3 py-1">
                  {slide.badge}
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] whitespace-pre-line tracking-tight">
                {slide.title}
              </h1>
              <p className="mt-5 text-white/70 text-base md:text-lg leading-relaxed max-w-sm">
                {slide.subtitle}
              </p>
              <div className="mt-8 flex gap-4">
                <Link
                  href={slide.href}
                  className="inline-flex items-center gap-2 bg-accent-red hover:bg-accent-red-dark text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 text-sm uppercase tracking-wide shadow-[0_0_24px_rgba(225,29,46,0.5)]"
                >
                  {slide.cta}
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 bg-white/10 border border-white/25 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl transition text-sm uppercase tracking-wide backdrop-blur-sm"
                >
                  View All
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation arrows */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2">
        <button
          onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
          className="h-10 w-10 rounded-full bg-white/10 border border-white/20 backdrop-blur flex items-center justify-center hover:bg-accent-red transition"
        >
          <ChevronLeft size={18} className="text-white" />
        </button>
        <button
          onClick={() => setCurrent((c) => (c + 1) % slides.length)}
          className="h-10 w-10 rounded-full bg-white/10 border border-white/20 backdrop-blur flex items-center justify-center hover:bg-accent-red transition"
        >
          <ChevronRight size={18} className="text-white" />
        </button>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "w-8 bg-accent-red" : "w-4 bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
