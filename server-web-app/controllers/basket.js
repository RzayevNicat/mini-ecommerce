const Basket = require("../modules/basket");
const Products = require("../modules/products");



const getBasket = (async (req, res) => {
    try {
        const rows = await Basket.findAll()
       
        
        res.json(rows);
    } catch (err) {
        console.error("Xəta:", err);
        res.status(500).json({ error: "Məlumat gətirilərkən xəta baş verdi" });
    }
});




const getBasketForUser = (async(req,res)=>{
 const { id } = req.params;

  try {
    const basketItems = await Basket.findAll({
      where: { userId: id },
      include: [{ model: Products }], // əgər product məlumatlarını da gətirmək istəyirsənsə
    });

    res.json(basketItems);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Səbət məlumatı gətirilərkən xəta baş verdi" });
  }
})



const addBasket = (async (req, res) => {
	 try {
    const { userId, productId, quantity } = req.body;

    // Əgər artıq həmin məhsul istifadəçinin səbətində varsa → quantity artır
    const existing = await Basket.findOne({ where: { userId, productId } });
    console.log(existing?.quantity);
    
    const product = await Products.findByPk(productId)
    if (existing?.quantity >= product.stock) {
       return res.status(500).json({ error: 'no stok' });
    }
    if (existing) {
      existing.quantity += quantity || 1;
      await existing.save();
      return res.json({ message: "Basket updated", basket: existing });
    }

    // Yoxdursa → yeni row aç
    const basket = await Basket.create({
      userId,
      productId,
      quantity: quantity || 1,
    });

    res.json({ message: "Product added to basket", basket });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




const decreaseBasket = (async (req, res) => {
 const { id } = req.params;

  try {
    const item = await Basket.findByPk(id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    if (item.quantity > 1) {
      item.quantity -= 1;
      await item.save();
    } else {
      await item.destroy(); // quantity 1-dirsə silinsin
    }

    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});




const deleteBasket = (async (req, res) => {
	try {
		const { id } = req.params;

		// Useri tap və sil
		const deleted = await Basket.destroy({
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
module.exports = { getBasket,addBasket, deleteBasket,getBasketForUser,decreaseBasket }