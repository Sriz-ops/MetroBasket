import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import QuickLinks from "@/components/home/QuickLinks";
import FeaturedParts from "@/components/home/FeaturedParts";
import PopularCategories from "@/components/home/PopularCategories";
import { fetchProductsOnServer } from "@/services/products-api";

export const metadata: Metadata = {
  title: "Shop Smarter",
  description:
    "Discover products, explore categories, and shop your favorites with MetroBasket.",
};

export default async function Home() {
  const featuredProducts = await fetchProductsOnServer({
    page: 1,
    pageSize: 8,
  });

  return (
    <main className="flex-1 bg-background">
      <Hero />
      <QuickLinks />
      <FeaturedParts initialProducts={featuredProducts.products} />
      <PopularCategories />
    </main>
  );
}
