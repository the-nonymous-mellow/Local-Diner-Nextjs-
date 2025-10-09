"use client";
import { PrismaClient } from "@prisma/client";
import Header from "@/app/menu/menu-sections/Header";
import FeatureDisplay from "@/app/menu/menu-sections/FeatureDisplay";
import FullDisplay from "@/app/menu/menu-sections/FullDisplay";

const prisma = new PrismaClient();

export default async function MenuPage() {
  const allItems = await prisma.menuItem.findMany({
  where: {
    NOT: { category: "Featured" },
  },
});

const sanitizedItems = allItems.map((item: any) => ({
  ...item,
  image: item.image || "/images/placeholder.jpg",
}));

const featuredDishesRaw = await prisma.menuItem.findMany({
  where: { category: "Featured" },
});

const featuredDishes = featuredDishesRaw.map((item: any) => ({
  ...item,
  image: item.image || "/images/placeholder.jpg",
}));

  
  return (
    <section>
      <Header />
      <FeatureDisplay dishes={featuredDishes} />
<FullDisplay items={sanitizedItems} />
    </section>
  );
}
