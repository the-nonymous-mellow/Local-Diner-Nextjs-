"use client";
import { PrismaClient } from "@prisma/client";
import Header from "@/app/menu/menu-sections/Header";
import FeatureDisplay from "@/app/menu/menu-sections/FeatureDisplay";
import FullDisplay from "@/app/menu/menu-sections/FullDisplay";

const prisma = new PrismaClient();

type MenuItemRaw = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string | null;
};

export default async function MenuPage() {
  const allItemsRaw = await prisma.menuItem.findMany({
    where: { NOT: { category: "Featured" } },
  });

  const sanitizedItems: MenuItemRaw[] = allItemsRaw.map((item: MenuItemRaw) => ({
  ...item,
  image: item.image ?? "/images/placeholder.jpg",
}));

  const featuredDishesRaw = await prisma.menuItem.findMany({
    where: { category: "Featured" },
  });

  const featuredDishes: MenuItemRaw[] = featuredDishesRaw.map((item: MenuItemRaw) => ({
    ...item,
    image: item.image ?? "/images/placeholder.jpg",
  }));

  return (
    <section>
      <Header />
      <FeatureDisplay dishes={featuredDishes} />
      <FullDisplay items={sanitizedItems} />
    </section>
  );
}
