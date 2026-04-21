const express = require('express');
const dotenv = require('dotenv');
const productController = require('./controllers/productController');
const orderController = require('./controllers/orderController');

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.get('/products', productController.getAllProducts);
app.get('/products/:id', productController.getProductById);
app.post('/products', productController.createProduct);

app.post('/checkout', orderController.checkout);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
