"use client";

export default function FeaturedDishes({ dishes }: { dishes: any[] }) {
  const images = [
    "/images/featured/delicious-gourmet-cheeseburger-with-fresh-ingredients.jpg",
    "/images/featured/high-angle-delicious-pizza-wooden-table.jpg",
    "/images/featured/caesar-salad.jpg",
  ];

  return (
    <section className="bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-2">Our Featured Dishes</h2>
        <p className="text-gray-600 text-lg">
          Local favorites that keep our customers coming back
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {dishes.map((dish, index) => (
          <div
            key={dish.id}
            className="rounded-lg overflow-hidden shadow-lg bg-orange-50"
          >
            <img
              src={images[index]}
              alt={dish.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">{dish.name}</h3>
              <p className="text-gray-700 mb-2">{dish.description}</p>
              <p className="text-orange-500 font-bold">R {dish.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
