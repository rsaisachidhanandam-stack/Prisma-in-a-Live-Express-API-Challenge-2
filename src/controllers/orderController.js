const prisma = require('../db/prisma');

// TASK 6: Secure with Transactions
// The checkout process must update stock and create an order atomically
const checkout = async (req, res) => {
  const { items } = req.body; // Array of { productId, quantity }

  try {
    const result = await prisma.$transaction(async (tx) => {
      let total = 0;
      const orderItemsData = [];

      for (const item of items) {
        // 1. Fetch product and check stock
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!product) {
          throw new Error(`Product with ID ${item.productId} not found`);
        }

        if (product.stock < item.quantity) {
          throw new Error(`Insufficient stock for product: ${product.name}`);
        }

        // 2. Decrement stock
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });

        total += product.price * item.quantity;
        orderItemsData.push({
          productId: item.productId,
          quantity: item.quantity,
          price: product.price,
        });
      }

      // 3. Create the order
      const order = await tx.order.create({
        data: {
          total: total,
          items: {
            create: orderItemsData,
          },
        },
        include: {
          items: true,
        },
      });

      return order;
    });

    res.status(201).json({ message: 'Order placed successfully', order: result });
  } catch (error) {
    if (error.message.includes('not found') || error.message.includes('Insufficient stock')) {
      return res.status(400).json({ error: error.message });
    }
    console.error('Transaction error:', error);
    res.status(500).json({ error: 'Checkout failed. Data rolled back.' });
  }
};

module.exports = {
  checkout,
};
