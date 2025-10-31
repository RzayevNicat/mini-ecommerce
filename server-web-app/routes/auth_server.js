const express = require('express');
const { postUser, login, logout, getUserr } = require('../controllers/auth');

const router = express.Router();
const { getAccessToRoute, upload } = require('../middlewares/auth/auth');

router.post('/register',upload.single("avatar"), postUser);
router.post('/login', login);
router.get('/profile', getAccessToRoute, getUserr);
router.get('/logout', getAccessToRoute, logout);
module.exports = router;