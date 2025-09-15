const { DataTypes } = require("sequelize");
const sequelize = require("../db/products_db");
const Basket = require("./basket");

// User modeli
const Users = sequelize.define("Users", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  surname:{
    type: DataTypes.STRING,
    allowNull:false
  }
  ,
  imgUrl:{
    type: DataTypes.STRING,
    allowNull:false
  }
  ,
  email:{
    type: DataTypes.STRING,
    allowNull:false
  },
  password:{
    type:DataTypes.STRING,
    allowNull:false
  }
},{
  timestamps: false   // ✅ Sequelize avtomatik tarix sütunları yaratmayacaq
});
Users.hasMany(Basket, { foreignKey: "userId" });
Basket.belongsTo(Users, { foreignKey: "userId" });
module.exports = Users;