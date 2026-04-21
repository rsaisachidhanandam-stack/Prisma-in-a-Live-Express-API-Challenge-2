const prisma = require('../src/db/prisma');

async function main() {
  console.log('Seeding database...');

  await prisma.product.deleteMany();
  await prisma.order.deleteMany();

  const p1 = await prisma.product.create({
    data: {
      name: 'Laptop',
      description: 'High-performance gaming laptop',
      price: 1200.0,
      stock: 10,
    },
  });

  const p2 = await prisma.product.create({
    data: {
      name: 'Smartphone',
      description: 'Latest model with 5G',
      price: 800.0,
      stock: 50,
    },
  });

  const p3 = await prisma.product.create({
    data: {
      name: 'Headphones',
      description: 'Noise-cancelling over-ear headphones',
      price: 250.0,
      stock: 100,
    },
  });

  console.log({ p1, p2, p3 });
  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
