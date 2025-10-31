const CustomError = require('../../helpers/errors/CustomError');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require("path");
const { isTokenIncluded, getAccessTokenFromHeader } = require('../../helpers/auth/tokenHelpers');
const getAccessToRoute = (req, res, next) => {
	const { JWT_SECRET_KEY } = process.env;
	if (!isTokenIncluded(req)) {
		return next(new CustomError('You are not authorization', 401));
	}
	const access_token = getAccessTokenFromHeader(req);
	jwt.verify(access_token, JWT_SECRET_KEY, (err, decoded) => {
		if (err) {
			return next(new CustomError('You are not authorized', 401));
		}
		req.user = {
			id: decoded.id,
			name: decoded.name,
			email: decoded.email,
			password: decoded.password
		};
		console.log(decoded);
		next();
	});
};
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });
module.exports = {
	getAccessToRoute,
    upload
};