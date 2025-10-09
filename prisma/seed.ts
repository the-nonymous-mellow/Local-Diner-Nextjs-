import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.menuItem.createMany({
    data: [
      // 🌟 Featured Items (these show on homepage)
      {
        name: "Cheeseburger",
        description: "Juicy beef patty with cheese",
        price: 79.99,
        category: "Featured",
        image:
          "/images/featured/delicious-gourmet-cheeseburger-with-fresh-ingredients.jpg",
      },
      {
        name: "Margherita Pizza",
        description: "Classic tomato and mozzarella",
        price: 99.99,
        category: "Featured",
        image: "/images/featured/high-angle-delicious-pizza-wooden-table.jpg",
      },
      {
        name: "Caesar Salad",
        description: "Romaine lettuce and parmesan",
        price: 65.0,
        category: "Featured",
        image: "/images/featured/caesar-salad.jpg",
      },

      // 🍳 BREAKFAST
      {
        name: "Classic Pancakes",
        description:
          "Three fluffy buttermilk pancakes served with butter and maple syrup",
        price: 55.0,
        category: "Breakfast",
        image: "/images/featured/classic-pancakes-1.jpg",
      },
      {
        name: "Eggs Benedict",
        description:
          "Poached eggs on English muffin with ham and hollandaise sauce",
        price: 70.0,
        category: "Breakfast",
        image: "/images/featured/eggs-benedict-1.jpg",
      },
      {
        name: "Breakfast Burrito",
        description:
          "Scrambled eggs, bacon, cheese, and hash browns wrapped in a flour tortilla",
        price: 65.0,
        category: "Breakfast",
        image: "/images/featured/breakfast-burrito.jpg",
      },

      // 🍔 LUNCH
      {
        name: "Classic Cheeseburger",
        description:
          "Beef patty with cheddar cheese, lettuce, tomato, and fries",
        price: 89.99,
        category: "Lunch",
        image: "/images/featured/classic-cheeseburger.jpg",
      },
      {
        name: "Grilled Chicken Club",
        description:
          "Grilled chicken breast with bacon, avocado, and chipotle mayo",
        price: 95.0,
        category: "Lunch",
        image: "/images/featured/grilled-chicken-club.jpg",
      },
      {
        name: "Caesar Salad",
        description:
          "Crisp romaine lettuce with parmesan, croutons, and caesar dressing",
        price: 65.0,
        category: "Lunch",
        image: "/images/featured/caesar-salad.jpg",
      },

      // ☕ BEVERAGES
      {
        name: "Fresh Coffee",
        description: "Locally roasted blend, served hot",
        price: 25.0,
        category: "Beverages",
        image: "/images/featured/fresh-coffee.jpg",
      },
      {
        name: "Fresh Juice",
        description: "Orange, apple, or cranberry",
        price: 30.0,
        category: "Beverages",
        image: "/images/featured/fresh-juice.jpg",
      },
      {
        name: "Milkshakes",
        description: "Vanilla, chocolate, or strawberry",
        price: 40.0,
        category: "Beverages",
        image: "/images/featured/milkshakes.jpg",
      },
      {
        name: "Iced Tea",
        description: "Sweet or unsweetened",
        price: 28.0,
        category: "Beverages",
        image: "/images/featured/iced-tea.jpg",
      },

      // 🍰 DESSERTS
      {
        name: "Chocolate Cake",
        description: "Rich chocolate layer cake with buttercream frosting",
        price: 55.0,
        category: "Desserts",
        image: "/images/featured/chocolate-cake.jpg",
      },
      {
        name: "Apple Pie",
        description: "Homemade apple pie served warm with vanilla ice cream",
        price: 50.0,
        category: "Desserts",
        image: "/images/featured/apple-pie.jpg",
      },
      {
        name: "Ice Cream Sundae",
        description:
          "Three scoops with hot fudge, whipped cream, and cherry on top",
        price: 45.0,
        category: "Desserts",
        image: "/images/featured/ice-cream-sundae.jpg",
      },
    ],
  });

  console.log("✅ Menu items successfully seeded!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
