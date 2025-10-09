"use client";

import React from "react";
import Image from "next/image";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string | null;
}

interface FullDisplayProps {
  items: MenuItem[];
}

const FullDisplay = ({ items }: FullDisplayProps) => {
  // Filter out Featured, "Salad", and "Main"
  const filteredItems = items.filter(
  (item) => {
    const name = item.name.toLowerCase().trim();
    return (
      item.category !== "Featured" &&
      !name.includes("salad") &&
      !name.includes("main")
    );
  }
);

  // Group remaining items by category
  const categories = Array.from(
    filteredItems.reduce((map, item) => {
      if (!map.has(item.category)) map.set(item.category, []);
      map.get(item.category)?.push(item);
      return map;
    }, new Map<string, MenuItem[]>())
  );

  // Descriptions for each category
  const categoryDescriptions: { [key: string]: string } = {
    Breakfast: "Start your day right with our delicious breakfast options.",
    Lunch: "Hearty meals to keep you energized throughout the day.",
    Beverages: "Refreshing drinks to quench your thirst.",
    Desserts: "Sweet treats to satisfy your cravings.",
  };

  return (
    <section className="bg-orange-50 py-16 px-6">
      <div className="max-w-7xl mx-auto space-y-16 text-center">
        {categories.map(([category, items]) => (
          <div key={category} className="space-y-6">
            {/* Category Header */}
            <div className="flex justify-center items-center space-x-2">
              <div className="bg-orange-500 text-white px-4 py-2 rounded-full font-semibold flex items-center space-x-2">
                <div className="w-5 h-5 bg-white rounded-full"></div>{" "}
                {/* icon placeholder */}
                <span>{category}</span>
              </div>
            </div>

            {/* Category Description */}
            <p className="text-gray-700 max-w-3xl mx-auto">
              {categoryDescriptions[category] || ""}
            </p>

            {/* Items Grid */}
            <div
              className={`grid justify-center ${
                category === "Beverages"
                  ? "grid-cols-1 sm:grid-cols-4 gap-6"
                  : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
              }`}
            >
              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl overflow-hidden shadow-lg bg-orange-50 flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-64">
                    <Image
                      src={item.image || ""}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-4 flex flex-col justify-between flex-grow">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold text-gray-800">
                        {item.name}
                      </h3>
                      <p className="text-orange-500 font-bold text-lg">
                        R {item.price}
                      </p>
                    </div>
                    <p className="text-gray-700 text-sm text-left">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FullDisplay;
