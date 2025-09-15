const { DataTypes } = require("sequelize");
const sequelize = require("../db/products_db");

const Basket = sequelize.define("Basket", {
  userId: {
    type: DataTypes.NUMBER,
    allowNull: false,
  },
  productId: {
    type: DataTypes.NUMBER,
    allowNull: false,
  },
  quantity: {
    type: DataTypes.NUMBER,
    defaultValue: 1,
  },
},{
  timestamps: false   // ✅ Sequelize avtomatik tarix sütunları yaratmayacaq
});

module.exports=  Basket;