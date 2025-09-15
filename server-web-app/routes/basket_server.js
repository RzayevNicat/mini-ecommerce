const express = require('express');
const { getBasket,addBasket,deleteBasket, getBasketForUser, decreaseBasket } = require('../controllers/basket');

const router = express.Router();

router.get('/basket', getBasket);
router.get('/basket/:id', getBasketForUser);
router.delete('/basket/:id', deleteBasket)
router.post('/basket/decrease/:id',decreaseBasket)
router.post('/basket/add',addBasket)
// router.post('/products/:id',addProduct)
module.exports = router;