import Link from "next/link";

export default function CancelPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center">
      <div className="text-5xl mb-4">🛒</div>
      <h1 className="text-2xl font-black">Checkout Cancelled</h1>
      <p className="text-muted mt-2">Your cart is still saved — pick up where you left off.</p>
      <Link href="/cart" className="mt-6 inline-flex items-center gap-2 bg-accent-red text-white font-bold px-6 py-3 rounded-xl hover:bg-accent-red-dark transition">
        Back to Cart
      </Link>
    </div>
  );
}
