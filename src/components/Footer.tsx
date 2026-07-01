"use client";

import Link from "next/link";
import { Zap, Mail, Phone, MapPin, Share2, MessageCircle, Rss, PlayCircle } from "lucide-react";
import { categories } from "@/data/products";

const socialIcons = [Share2, MessageCircle, Rss, PlayCircle];

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-charcoal mt-20">
      {/* Newsletter */}
      <div className="bg-accent-red">
        <div className="mx-auto max-w-7xl px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white font-bold text-xl">Join the AutoHub Community</h3>
            <p className="text-red-100 text-sm mt-1">Get exclusive deals and new arrival alerts</p>
          </div>
          <form className="flex gap-2 w-full md:w-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email…"
              className="bg-white/15 border border-white/30 text-white placeholder:text-red-200 rounded-xl px-4 py-3 text-sm outline-none focus:bg-white/20 w-full md:w-72"
            />
            <button className="bg-white text-accent-red font-bold px-6 py-3 rounded-xl text-sm hover:bg-red-50 transition whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="text-accent-red" size={22} fill="currentColor" />
            <span className="font-black text-xl">AUTO<span className="text-accent-red">HUB</span></span>
          </Link>
          <p className="text-muted text-sm leading-relaxed">
            Your premium destination for automotive parts, accessories, and performance upgrades.
          </p>
          <div className="flex gap-3">
            {socialIcons.map((Icon, i) => (
              <a key={i} href="#" className="h-9 w-9 rounded-full bg-background flex items-center justify-center text-muted hover:text-accent-red hover:bg-charcoal-light transition border border-border-subtle">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-widest text-muted mb-4">Categories</h4>
          <ul className="space-y-2">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link href={`/shop?category=${c.slug}`} className="text-sm text-muted hover:text-foreground transition">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Help */}
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-widest text-muted mb-4">Help</h4>
          <ul className="space-y-2">
            {["FAQ", "Shipping Policy", "Return Policy", "Track Your Order", "Contact Us", "Privacy Policy"].map((l) => (
              <li key={l}>
                <Link href="#" className="text-sm text-muted hover:text-foreground transition">{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-widest text-muted mb-4">Contact</h4>
          <ul className="space-y-3">
            {[
              { Icon: Phone, text: "+1 (800) 123-4567" },
              { Icon: Mail, text: "support@autohub.com" },
              { Icon: MapPin, text: "123 Motor Drive, Detroit, MI 48201" },
            ].map(({ Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <Icon size={15} className="text-accent-red mt-0.5 shrink-0" />
                <span className="text-sm text-muted">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border-subtle">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <p>© {new Date().getFullYear()} AutoHub. All rights reserved.</p>
          <p>Built with Next.js 15 + Stripe</p>
        </div>
      </div>
    </footer>
  );
}
