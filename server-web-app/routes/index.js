const express = require('express');
const products = require('./products_server');
const users = require('./user_server')
const basket = require('./basket_server')
const router = express.Router();

router.use('/', products);
router.use('/',users)
router.use('/',basket)

module.exports = router;