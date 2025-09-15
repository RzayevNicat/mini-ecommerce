const express = require('express');
const { getProducts, postProduct, deleteProduct, updateProduct, getProductById, addProduct } = require('../controllers/products');

const router = express.Router();

router.get('/products', getProducts);
router.post('/products', postProduct);
router.delete('/products/:id', deleteProduct);
router.put('/products/:id',updateProduct)
router.get('/products/:id',getProductById)
router.post('/products/:id',addProduct)
module.exports = router;