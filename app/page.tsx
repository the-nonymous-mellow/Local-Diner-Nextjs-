import { PrismaClient } from "@prisma/client";
import FeaturedDishes from "@/app/home-sections/FeaturedDishes";
import AboutSection from "@/app/home-sections/AboutSection";
import ContactSection from "@/app/home-sections/ContactSection";

const prisma = new PrismaClient();

type MenuItemRaw = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string | null;
};

export default async function Home() {
  const featuredDishesRaw = await prisma.menuItem.findMany({
    where: { category: "Featured" },
  });

  const featuredDishes: MenuItemRaw[] = featuredDishesRaw.map((item: MenuItemRaw) => ({
    ...item,
    image: item.image ?? "/images/placeholder.jpg",
  }));

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="w-full h-[100vh] flex flex-col items-center justify-center text-center bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: "url('/images/restaurant-interior.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="text-white">Welcome to </span>
            <span className="text-yellow-400">Local Diner</span>
          </h1>
          <p className="text-gray-200 text-lg sm:text-xl mb-8">
            Where every bite feels like home
          </p>
          <a
            href="/menu"
            className="bg-orange-500 text-white font-semibold py-3 px-6 rounded-md hover:bg-orange-600 transition-colors"
          >
            View Menu
          </a>
        </div>
      </section>

      {/* Client-side animated sections */}
      <FeaturedDishes dishes={featuredDishes} />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
