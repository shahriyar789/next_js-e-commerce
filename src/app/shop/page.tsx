import { Suspense } from "react";
import { ShopClient } from "./ShopClient";

export const metadata = {
  title: "Shop — AutoHub",
  description: "Browse our full range of premium automotive parts and accessories.",
};

export default function ShopPage() {
  return (
    <Suspense>
      <ShopClient />
    </Suspense>
  );
}
