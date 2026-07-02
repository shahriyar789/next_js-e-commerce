"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingCart, Heart, Search, Menu, X, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore, useWishlistStore } from "@/store/cart";
import { categories } from "@/data/products";

const navLinks = [
  { label: "Shop All", href: "/shop" },
  { label: "Categories", href: "/shop" },
  { label: "New Arrivals", href: "/shop?filter=new" },
  { label: "Flash Sale", href: "/shop?filter=sale" },
];

export function Header() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { openCart, totalItems } = useCartStore();
  const wishlistIds = useWishlistStore((s) => s.ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/shop?search=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery("");
    }
  };
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {              // 👈 YE PURA BLOCK ADD KARO
    setMounted(true);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-accent-red text-white text-xs py-2 text-center font-medium tracking-wide hidden md:block">
        🚗 Free Shipping on orders above $99 &nbsp;|&nbsp; Use code <strong>AUTOHUB10</strong> for 10% off
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur border-b border-border-subtle shadow-lg shadow-black/20"
            : "bg-background border-b border-border-subtle"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Zap className="text-accent-red" size={22} fill="currentColor" />
            <span className="font-black text-xl tracking-tight">
              AUTO<span className="text-accent-red">HUB</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {navLinks.map((l) => (
              <Link
                key={l.href + l.label}
                href={l.href}
                className="text-muted hover:text-foreground transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-charcoal-light transition text-muted hover:text-foreground"
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            <Link
              href="/wishlist"
              className="relative h-9 w-9 rounded-full flex items-center justify-center hover:bg-charcoal-light transition text-muted hover:text-foreground"
              aria-label="Wishlist"
            >
               <Heart size={18} />
              {mounted && wishlistIds.length > 0 && (    // 👈 "mounted &&" add karo
                <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 bg-accent-red text-white text-[10px] font-bold rounded-full flex items-center justify-center px-0.5">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <button
              onClick={openCart}
              className="relative h-9 w-9 rounded-full flex items-center justify-center hover:bg-charcoal-light transition text-muted hover:text-foreground"
              aria-label="Cart"
            >
               <ShoppingCart size={18} />
              {mounted && totalItems() > 0 && (          // 👈 "mounted &&" add karo
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 h-4 min-w-4 bg-accent-red text-white text-[10px] font-bold rounded-full flex items-center justify-center px-0.5"
                >
                  {totalItems()}
                </motion.span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden h-9 w-9 rounded-full flex items-center justify-center hover:bg-charcoal-light transition"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Category bar */}
        <div className="hidden md:block border-t border-border-subtle bg-charcoal">
          <div className="mx-auto max-w-7xl px-4 flex gap-6 overflow-x-auto scrollbar-hide py-2">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/shop?category=${c.slug}`}
                className="text-xs text-muted whitespace-nowrap hover:text-accent-red transition-colors font-medium py-1"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border-subtle bg-charcoal overflow-hidden"
            >
              <div className="px-4 py-4 space-y-3">
                {navLinks.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-sm text-muted hover:text-foreground py-1"
                  >
                    {l.label}
                  </Link>
                ))}
                <hr className="border-border-subtle" />
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/shop?category=${c.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="block text-sm text-muted hover:text-accent-red py-1"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur flex items-start justify-center pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.form
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              onSubmit={handleSearch}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for products, brands, categories…"
                  className="w-full bg-charcoal border border-border-subtle rounded-2xl py-4 pl-12 pr-16 text-lg outline-none focus:border-accent-red transition"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-accent-red text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-accent-red-dark transition"
                >
                  Search
                </button>
              </div>
              <p className="mt-3 text-center text-xs text-muted">Press Esc or click outside to close</p>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
