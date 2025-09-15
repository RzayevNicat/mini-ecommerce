const express = require('express');
const { getUsers,getUser } = require('../controllers/user');

const router = express.Router();

router.get('/users', getUsers);
// router.post('/products', postProduct);
// router.delete('/products/:id', deleteProduct);
// router.put('/products/:id',updateProduct)
router.get('/users/:id',getUser)
// router.post('/products/:id',addProduct)
module.exports = router;