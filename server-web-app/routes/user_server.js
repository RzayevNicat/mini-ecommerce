const express = require('express');
const { getUsers,getUser } = require('../controllers/user');
const multer = require('multer');
const path = require("path");
const router = express.Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });
router.get('/users', getUsers);
// router.post('/products', postProduct);
// router.delete('/products/:id', deleteProduct);
// router.put('/products/:id',updateProduct)
router.get('/users/:id',getUser)
// router.post('/register',upload.single("avatar"), register_user)
// router.post('/login', login_user)
// router.post('/products/:id',addProduct)
module.exports = router;