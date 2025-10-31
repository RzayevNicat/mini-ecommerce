const express = require('express');
const products = require('./products_server');
const users = require('./user_server')
const basket = require('./basket_server')
const router = express.Router();
const auth = require('./auth_server')
router.use('/', products);
router.use('/',users)
router.use('/',basket)
router.use('/',auth)

module.exports = router;