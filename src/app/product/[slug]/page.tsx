import { notFound } from "next/navigation";
import { getProduct, products, getRelated } from "@/data/products";
import { ProductDetailClient } from "./ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";
import type { Metadata } from "next";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} — AutoHub`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelated(product, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <ProductDetailClient product={product} />

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-border-subtle pt-12">
          <div className="mb-8">
            <span className="text-xs uppercase tracking-widest text-accent-red font-bold">You May Also Like</span>
            <h2 className="text-2xl font-black mt-0.5">Related Products</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
