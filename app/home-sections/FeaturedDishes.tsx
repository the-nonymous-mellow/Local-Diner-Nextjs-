"use client";

import Image from "next/image";

interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string | null;
}

export default function FeaturedDishes({ dishes }: { dishes: Dish[] }) {
  return (
    <section className="bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-2">Our Featured Dishes</h2>
        <p className="text-gray-600 text-lg">
          Local favorites that keep our customers coming back
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {dishes.map((dish) => (
          <div
            key={dish.id}
            className="rounded-2xl overflow-hidden shadow-lg bg-orange-50 flex flex-col"
          >
            <div className="relative h-64">
              <Image
                src={dish.image || ""}
                alt={dish.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-4 flex flex-col justify-between flex-grow">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-gray-800">
                  {dish.name}
                </h3>
                <p className="text-orange-500 font-bold text-lg">
                  R {dish.price}
                </p>
              </div>
              <p className="text-gray-700 text-sm">{dish.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <a
          href="/menu"
          className="inline-block bg-orange-500 text-white font-semibold py-3 px-6 rounded-md hover:bg-orange-600 transition-colors"
        >
          View Full Menu
        </a>
      </div>
    </section>
  );
}
