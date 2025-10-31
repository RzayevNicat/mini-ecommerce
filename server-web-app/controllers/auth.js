const User = require('../modules/user')
const CustomError = require('../helpers/errors/CustomError')
const { validateInputs, comparePassword } = require('../helpers/auth/inputHelpers');
const AsyncErrorHandler = require('express-async-handler');
const { sendJwtToClient } = require('../helpers/auth/tokenHelpers');
const postUser = AsyncErrorHandler(async(req,res,next)=>{
   
    console.log(req.body);
    
    const {
     name,
     surname,
     email,
     password
    } = req.body
    const imgUrl = req.file ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}` : null;
     const userCheck = await User.findOne({ where: { email } });
     if (userCheck) {
        return res
		.status(400)
		.json({
			success: true,
			message: 'Istifadeci movcuddur'
		});
        
     }
    const user = await User.create({
        name,
        surname,
        email,
        imgUrl,
        password
    })
    sendJwtToClient(user, res);
})
const login = AsyncErrorHandler(async (req, res, next) => {
	const { email, password } = req.body;
	if (!validateInputs(email, password)) {
		return next(new CustomError('Please check your input', 400));
	}
	const user = await User.findOne({ where: { email } });
    
	if (password !== user.password) {
		return next(new CustomError('Plesae check your Password'));
	}
	sendJwtToClient(user, res);
});
const logout = AsyncErrorHandler(async (req, res, next) => {
	const { NODE_ENV } = process.env;

	return res
		.status(200)
		.cookie({
			httpOnly: true,
			expires: new Date(Date.now()),
			secure: NODE_ENV === 'development' ? false : true
		})
		.json({
			success: true,
			message: 'Logout'
		});
});
const getUserr = (req, res, next) => {
	res.json({
		success: true,
		data: {
			id: req.user.id,
			name: req.user.name,
			email: req.user.email,
			password: req.user.password
		}
	});
};
module.exports = {
	postUser,
	logout,
	login,
	getUserr
};
