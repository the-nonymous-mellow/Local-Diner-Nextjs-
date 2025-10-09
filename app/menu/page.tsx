"use client";
import { PrismaClient } from "@prisma/client";
import Header from "@/app/menu/menu-sections/Header";
import FeatureDisplay from "@/app/menu/menu-sections/FeatureDisplay";
import FullDisplay from "@/app/menu/menu-sections/FullDisplay";

const prisma = new PrismaClient();

export default async function MenuPage() {
  const featuredDishes = await prisma.menuItem.findMany({
    where: { category: "Featured" },
  });

  const allItems = await prisma.menuItem.findMany();
  return (
    <section>
      <Header />
      <FeatureDisplay dishes={featuredDishes}  />
      <FullDisplay items={allItems} />
    </section>
  );
}
