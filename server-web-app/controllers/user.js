const Users = require("../modules/user");
const multer = require("multer");
const path = require("path");
const express = require("express");
require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();
const getUsers = (async (req, res) => {
    try {
        const rows = await Users.findAll()
        console.log(rows);
        
        res.json(rows);
    } catch (err) {
        console.error("Xəta:", err);
        res.status(500).json({ error: "Məlumat gətirilərkən xəta baş verdi" });
    }
});
const getUser = (async (req, res) => {
	try {
		const { id } = req.params
		const user = await Users.findByPk(id);
		if (!user) {
			return res.status(404).json({ error: "Istifadeci tapılmadı" });
		}
		res.status(201).json(user)
	}
	catch (err) {
		console.log(err);

	}
});


// const register_user = (async(req,res)=>{
//   // console.log(req.body);
  
//   const { name,surname, email, password } = req.body;
// 	try {
//     // mövcud istifadəçini yoxla
//     const existingUser = await Users.findOne({ where: { email } });
//     if (existingUser) return res.status(400).json({ message: "User already exists" });

//     // şifrə hash
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // avatar URL
//     let avatarUrl = null;
//     if (req.file) {
//       avatarUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
//     }

//     // yeni istifadəçi yarat
//     const user = await Users.create({
//       name,
//       surname,
//       email,
//       password: hashedPassword,
//       imgUrl: avatarUrl, // models/User.js-də avatar sütunu olmalıdır
//     });

//     res.status(201).json({
//       message: "User registered successfully",
//       user: {
//         id: user.id,
//         name: user.name,
//         surname:user.surname,
//         email: user.email,
//         imgUrl: user.imgUrl,
//       },
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// })
// const login_user = (async(req,res)=>{
// 	const { email, password } = req.body;

//   try {
//     const user = await Users.findOne({ where: { email } });
//     if (!user) return res.status(400).json({ message: "Invalid credentials" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
//     res.json({ token, user: { id: user.id, name: user.name,surname:user.surname, email: user.email, imgUrl:user.imgUrl } });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// })
module.exports = { getUsers,getUser }