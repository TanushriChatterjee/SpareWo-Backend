const { DataTypes } = require('sequelize');

module.exports = product;

function product(sequelize) {
    const attributes = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        title: { type: DataTypes.STRING, allNull: true, defaultValue: "" },
        brand: { type: DataTypes.STRING, allNull: true, defaultValue: "" },
        model: { type: DataTypes.JSON, allNull: true, defaultValue: [] },
        categories: { type: DataTypes.STRING, allNull: true, defaultValue: "" },
        in_stock: { type: DataTypes.INTEGER, allNull: true, defaultValue: 0 },
        yom: { type: DataTypes.JSON, allNull: true, defaultValue: [] },
        product_condition: { type: DataTypes.STRING, allNull: true, defaultValue: "" },
        product_img: { type: DataTypes.STRING, allNull: true, defaultValue: "" },
        selling_price: { type: DataTypes.STRING, allNull: true, defaultValue: "" },
        // cost_price : {type: DataTypes.STRING , allNull : true},
        product_description: { type: DataTypes.STRING, allNull: true, defaultValue: "" },
        additional_img: { type: DataTypes.JSON, allNull: true, defaultValue: [] },
        isPublished: { type: DataTypes.STRING, allNull: true, defaultValue: "" },
        merchant_id: { type: DataTypes.INTEGER, allowNull: true, defaultValue: 0 },
        item_sold: { type: DataTypes.INTEGER, allNull: false, defaultValue: 0 },
        part_number: { type: DataTypes.STRING, allNull: true, defaultValue: "" },
        part_name: { type: DataTypes.STRING, allNull: true, defaultValue: "" }
    }
    // product.associate = function (models) {
    //     product.hasOne(models.Cart, {
    //       foreignKey: "userId",
    //       sourceKey: "id",
    //     });
    //   };
    return sequelize.define('products', attributes);
}