import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getProduct } from "@/data/products";

export async function POST(req: NextRequest) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        { error: "STRIPE_SECRET_KEY is not configured. Add it to .env.local" },
        { status: 500 }
      );
    }

    const { items } = await req.json() as { items: { productId: string; quantity: number }[] };
    if (!items?.length) return NextResponse.json({ error: "Cart is empty" }, { status: 400 });

    const line_items = items.map(({ productId, quantity }) => {
      const product = getProduct(productId);
      if (!product) throw new Error(`Unknown product: ${productId}`);
      return {
        price_data: {
          currency: "usd",
          product_data: {
            name: product.name,
            description: `${product.brand} — ${product.category}`,
            images: [product.image],
          },
          unit_amount: product.price,
        },
        quantity: Math.max(1, Math.min(99, Math.floor(quantity))),
      };
    });

    const origin =
      req.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
      shipping_address_collection: { allowed_countries: ["US", "CA", "GB", "AU", "PK"] },
      billing_address_collection: "auto",
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Checkout failed" },
      { status: 500 }
    );
  }
}
