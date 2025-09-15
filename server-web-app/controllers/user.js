const Users = require("../modules/user");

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
module.exports = { getUsers,getUser }