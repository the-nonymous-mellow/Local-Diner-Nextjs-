import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  await prisma.menuItem.createMany({
    data: [
      { name: "Cheeseburger", description: "Juicy beef patty with cheese", price: 79.99, category: "Main" },
      { name: "Margherita Pizza", description: "Classic tomato and mozzarella", price: 99.99, category: "Main" },
      { name: "Caesar Salad", description: "Romaine lettuce and parmesan", price: 65.00, category: "Salad" },
    ],
  })
}

main()
  .then(() => console.log('Seed complete'))
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect())
