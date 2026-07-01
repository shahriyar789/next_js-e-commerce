"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { products, categories, brands } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Best Rating", value: "rating" },
  { label: "Most Reviews", value: "reviews" },
];

export function ShopClient() {
  const params = useSearchParams();
  const router = useRouter();

  const [sort, setSort] = useState("featured");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(50000);
  const [showFilters, setShowFilters] = useState(false);

  const activeCategory = params.get("category") || "";
  const activeFilter = params.get("filter") || "";
  const searchQuery = params.get("search") || "";

  const filtered = useMemo(() => {
    let list = [...products];

    if (activeCategory) list = list.filter((p) => p.category === activeCategory);
    if (activeFilter === "new") list = list.filter((p) => p.isNew);
    if (activeFilter === "sale") list = list.filter((p) => p.isFlashSale);
    if (activeFilter === "bestseller") list = list.filter((p) => p.isBestSeller);
    if (searchQuery)
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    if (selectedBrands.length > 0) list = list.filter((p) => selectedBrands.includes(p.brand));
    list = list.filter((p) => p.price <= maxPrice);

    switch (sort) {
      case "price-asc": return list.sort((a, b) => a.price - b.price);
      case "price-desc": return list.sort((a, b) => b.price - a.price);
      case "rating": return list.sort((a, b) => b.rating - a.rating);
      case "reviews": return list.sort((a, b) => b.reviewCount - a.reviewCount);
      default: return list;
    }
  }, [activeCategory, activeFilter, searchQuery, selectedBrands, maxPrice, sort]);

  function clearFilters() {
    setSelectedBrands([]);
    setMaxPrice(50000);
    setSort("featured");
    router.push("/shop");
  }

  const hasFilters = activeCategory || activeFilter || searchQuery || selectedBrands.length > 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      {/* Page title */}
      <div className="mb-8">
        <h1 className="text-3xl font-black">
          {searchQuery ? `Results for "${searchQuery}"` : activeCategory ? categories.find((c) => c.slug === activeCategory)?.name || "Shop" : "All Products"}
        </h1>
        <p className="text-muted text-sm mt-1">{filtered.length} products found</p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters */}
        <aside className={`w-60 shrink-0 hidden lg:block`}>
          <div className="sticky top-28 space-y-6">
            {/* Categories */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted font-bold mb-3">Category</h3>
              <ul className="space-y-1">
                <li>
                  <button
                    onClick={() => router.push("/shop")}
                    className={`w-full text-left text-sm px-3 py-2 rounded-lg transition ${!activeCategory ? "bg-accent-red text-white" : "text-muted hover:text-foreground hover:bg-charcoal-light"}`}
                  >
                    All Products
                  </button>
                </li>
                {categories.map((c) => (
                  <li key={c.slug}>
                    <button
                      onClick={() => router.push(`/shop?category=${c.slug}`)}
                      className={`w-full text-left text-sm px-3 py-2 rounded-lg transition ${activeCategory === c.slug ? "bg-accent-red text-white" : "text-muted hover:text-foreground hover:bg-charcoal-light"}`}
                    >
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted font-bold mb-3">Max Price</h3>
              <input
                type="range"
                min={1000}
                max={50000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-accent-red"
              />
              <div className="flex justify-between text-xs text-muted mt-1">
                <span>$0</span>
                <span className="text-foreground font-semibold">${(maxPrice / 100).toFixed(0)}</span>
                <span>$500</span>
              </div>
            </div>

            {/* Brands */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted font-bold mb-3">Brand</h3>
              <div className="space-y-1.5">
                {brands.map((b) => (
                  <label key={b} className="flex items-center gap-2.5 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(b)}
                      onChange={() =>
                        setSelectedBrands((prev) =>
                          prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]
                        )
                      }
                      className="accent-accent-red"
                    />
                    <span className="text-sm text-muted group-hover:text-foreground transition">{b}</span>
                  </label>
                ))}
              </div>
            </div>

            {hasFilters && (
              <button onClick={clearFilters} className="text-xs text-accent-red flex items-center gap-1 hover:underline">
                <X size={12} /> Clear all filters
              </button>
            )}
          </div>
        </aside>

        {/* Product area */}
        <div className="flex-1">
          {/* Sort bar */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 text-sm border border-border-subtle px-4 py-2 rounded-lg hover:border-accent-red transition"
            >
              <SlidersHorizontal size={14} /> Filters
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="ml-auto bg-charcoal border border-border-subtle rounded-lg px-3 py-2 text-sm outline-none focus:border-accent-red"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted">
              <p className="text-xl font-semibold">No products found</p>
              <p className="text-sm mt-2">Try adjusting your filters or search query</p>
              <button onClick={clearFilters} className="mt-4 text-accent-red text-sm hover:underline">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.06, 0.4) }}
                >
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
