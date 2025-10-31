const jwt= require("jsonwebtoken");


 const createJwtToken = (user) => {
  const payload = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET || "secret_key", {
    expiresIn: "1h",
  });

  return token;
};
const sendJwtToClient = (user, res) => {
	const token = createJwtToken(user);
	const {  NODE_ENV } = process.env;
    console.log(user);
    
	return res
		.status(200)
		.cookie('access_token', token, {
			httpOnly: true,
			secure: NODE_ENV === 'development' ? false : true
		})
		.json({
			success: true,
			access_token: token,
			data: {
				id:user.id,
				name: user.name,
                surname:user.surname,
                imgUrl:user.imgUrl,
				email: user.email,
			}
		});
};

const isTokenIncluded = (req) => {
	return req.headers.authorization && req.headers.authorization.startsWith('Bearer:');
};

const getAccessTokenFromHeader = (req) => {
	const authorization = req.headers.authorization;
	const access_token = authorization.split(' ')[1];
	return access_token;
};
module.exports = {
	sendJwtToClient,
	isTokenIncluded,
	getAccessTokenFromHeader
};