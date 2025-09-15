const { Op } = require("sequelize");
const products_db = require("../db/products_db");
const Products = require("../modules/products");

const getProducts = (async (req, res) => {
	try {
		let { page, limit, brand, search, sort } = req.query;
		let where = {}
		if (brand) where.brand = brand
		page = parseInt(page) || 1;
		limit = parseInt(limit) || 8;
		if (search) {
			where[Op.or] = [
				{ name: { [Op.like]: `%${search}%` } },
				{ brand: { [Op.like]: `%${search}%` } }
			];
		}
		let order = [["id", "ASC"]];
		if (sort) {
			switch (sort) {
				case "price_asc":
					order = [["price", "ASC"]];
					break;
				case "price_desc":
					order = [["price", "DESC"]];
					break;
				case "name_asc":
					order = [["name", "ASC"]];
					break;
				case "name_desc":
					order = [["name", "DESC"]];
					break;
			}
		}
		const { count, rows } = await Products.findAndCountAll({
			where,
			limit: page * limit,
			order
		});

		res.json({
			totalItems: count,
			totalPages: Math.ceil(count / limit),
			currentPage: page,
			data: rows
		});
	} catch (err) {
		console.error("Xəta:", err);
		res.status(500).json({ error: "Məlumat gətirilərkən xəta baş verdi" });
	}
});
const getProductById = (async (req, res) => {
	try {
		const { id } = req.params
		const product = await Products.findByPk(id);
		if (!product) {
			return res.status(404).json({ error: "Mehsul tapılmadı" });
		}
		res.status(201).json(product)
	}
	catch (err) {
		console.log(err);

	}
})
const postProduct = (async (req, res) => {
	// console.log(req.body);
	try {
		const { name, price, imgUrl, isHome } = req.body;
		const product = await Products.create({ name, price, imgUrl, isHome });
		res.status(201).json(product);
	} catch (err) {
		console.error("Xəta:", err);
		res.status(500).json({ error: "Məlumat əlavə olunmadı" });
	}
});
const deleteProduct = (async (req, res) => {
	try {
		const { id } = req.params;

		// Useri tap və sil
		const deleted = await Products.destroy({
			where: { id }
		});

		if (!deleted) {
			return res.status(404).json({ error: "Mehsul tapılmadı" });
		}

		res.json({ message: "Mehsul silindi" });
	} catch (err) {
		console.error("Xəta:", err);
		res.status(500).json({ error: "Silinmə zamanı xəta baş verdi" });
	}
})
const updateProduct = (async (req, res) => {
	try {
		const { id } = req.params;
		const { name, price, imgUrl, isHome } = req.body;

		// Useri tap
		const product = await Products.findByPk(id);
		if (!product) {
			return res.status(404).json({ error: "Mehsul tapılmadı" });
		}

		// Məlumatı yenilə
		product.name = name || product.name;
		product.price = price || product.price;
		product.imgUrl = imgUrl || product.imgUrl;
		product.isHome = isHome || product.isHome;

		await product.save();

		res.json({ message: "İstifadəçi yeniləndi", product });
	} catch (err) {
		console.error("Xəta:", err);
		res.status(500).json({ error: "Yeniləmə zamanı xəta baş verdi" });
	}
})
const addProduct = (async (req, res) => {
	try {
		const { id } = req.params;
		const { stock } = req.body;

		// Useri tap
		const product = await Products.findByPk(id);
		
		if (product.stock ===0) {
			return res.status(404).json({ error: "Mehsul Stokda yoxdur" });
		}

		product.stock = product.stock - stock
		await product.save()

		res.json({ message: "karta elave edildi", product });
	} catch (err) {
		console.error("Xəta:", err);
		res.status(500).json({ error: "Yeniləmə zamanı xəta baş verdi" });
	}
})
module.exports = { getProducts, postProduct, deleteProduct, updateProduct, getProductById,addProduct }