"use client";

import { motion } from "framer-motion";
import { Shield, Truck, RotateCcw, Headphones, CreditCard, Award } from "lucide-react";
import { StarRating } from "@/components/ui/star-rating";

const perks = [
  { icon: Truck, title: "Free Shipping", desc: "On all orders above $99. Fast tracked delivery." },
  { icon: Shield, title: "Genuine Parts", desc: "100% authentic products from verified brands." },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day hassle-free return policy on all items." },
  { icon: Headphones, title: "24/7 Support", desc: "Expert automotive advisors always available." },
  { icon: CreditCard, title: "Secure Payment", desc: "All transactions encrypted via Stripe." },
  { icon: Award, title: "Quality Guarantee", desc: "Every product tested before it ships." },
];

const reviews = [
  { name: "James R.", rating: 5, text: "Ordered carbon fiber steering wheel — arrived in 2 days, fitment was perfect. The quality is incredible for the price.", vehicle: "2019 BMW M3" },
  { name: "Sarah K.", rating: 5, text: "LED kit installation took 15 minutes and the difference is night and day. My car looks brand new!", vehicle: "2021 Toyota Camry" },
  { name: "Mike T.", rating: 4, text: "Ceramic coating kit was everything the description promised. Car has been beading water beautifully for 3 months.", vehicle: "2020 Ford Mustang" },
];

export function WhyUsSection() {
  return (
    <section className="bg-charcoal border-y border-border-subtle py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-accent-red font-bold">Why AutoHub</span>
          <h2 className="text-2xl md:text-3xl font-black mt-1">Built for Drivers, By Drivers</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {perks.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-background border border-border-subtle rounded-xl p-5 flex gap-4 items-start"
            >
              <div className="bg-accent-red/10 border border-accent-red/20 rounded-lg p-2.5 shrink-0">
                <Icon size={20} className="text-accent-red" />
              </div>
              <div>
                <h3 className="font-bold text-sm">{title}</h3>
                <p className="text-muted text-xs mt-1 leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center mb-10">
        <span className="text-xs uppercase tracking-widest text-accent-red font-bold">Testimonials</span>
        <h2 className="text-2xl md:text-3xl font-black mt-1">What Drivers Say</h2>
        <div className="flex justify-center items-center gap-2 mt-2">
          <StarRating rating={5} size={16} />
          <span className="text-muted text-sm">4.8 average from 2,400+ reviews</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-charcoal border border-border-subtle rounded-xl p-6"
          >
            <StarRating rating={r.rating} />
            <p className="text-sm text-muted mt-3 leading-relaxed">"{r.text}"</p>
            <div className="mt-4 pt-4 border-t border-border-subtle flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-accent-red/20 flex items-center justify-center text-xs font-bold text-accent-red">
                {r.name[0]}
              </div>
              <div>
                <p className="text-sm font-semibold">{r.name}</p>
                <p className="text-xs text-muted">{r.vehicle}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
