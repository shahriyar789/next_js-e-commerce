import { HeroSlider } from "@/components/home/HeroSlider";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { BestSellersSection, NewArrivalsSection } from "@/components/home/ProductSections";
import { FlashSaleSection } from "@/components/home/FlashSaleSection";
import { WhyUsSection, ReviewsSection } from "@/components/home/TrustSections";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <CategoriesSection />
      <BestSellersSection />
      <FlashSaleSection />
      <NewArrivalsSection />
      <WhyUsSection />
      <ReviewsSection />
    </>
  );
}
