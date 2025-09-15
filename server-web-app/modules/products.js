const { DataTypes } = require("sequelize");
const sequelize = require("../db/products_db");
const Basket = require("./basket");

// User modeli
const Products = sequelize.define("Products", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  price:{
    type: DataTypes.NUMBER,
    allowNull:false
  }
  ,
  imgUrl:{
    type: DataTypes.STRING,
    allowNull:false
  }
  ,
  price:{
    type: DataTypes.NUMBER,
    allowNull:false
  },
  isHome:{
    type:DataTypes.NUMBER,
    allowNull:false
  },
  brand: { 
    type: DataTypes.STRING ,
    allowNull:false
  },
    stock: { 
    type: DataTypes.NUMBER ,
    allowNull:false
  },
},{
  timestamps: false   // ✅ Sequelize avtomatik tarix sütunları yaratmayacaq
});
Products.hasMany(Basket, { foreignKey: "productId" });
Basket.belongsTo(Products, { foreignKey: "productId" });

module.exports = Products;