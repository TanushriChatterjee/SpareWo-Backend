const { DataTypes } = require("sequelize");

module.exports = order;
function order(sequelize) {
  const attributes = {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    order_id: {
      type: DataTypes.STRING(4),
      allowNull: false,
      // unique: true,
      defaultValue: ""
    },
    product_name: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: ""
    },
    customer_name: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: ""
    },
    category: {
      type: DataTypes.STRING,
      defaultValue: ""
    },
    qty: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    car_yom: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    order_condition: {
      type: DataTypes.STRING,
      defaultValue: false,
    },
    product_img: {
      type: DataTypes.STRING,
      defaultValue: ""
    },
    product_id: { type: DataTypes.STRING, allowNull: false, defaultValue: "" },
    merchant_id: { type: DataTypes.STRING, allowNull: false, defaultValue: "" },
    order_date: { type: DataTypes.STRING, allowNull: true, defaultValue: "" },
    order_amount: { type: DataTypes.STRING, allowNull: true, defaultValue: "" },

    order_status: {
      type: DataTypes.ENUM(
        "Pending",
        "Approved",
        "Shipped",
        "Delivered",
        "Failed"
      ),
      defaultValue: "Pending",
    },
    order_comment: { type: DataTypes.STRING, allowNull: true, },
  };
  return sequelize.define("orders", attributes);
}
