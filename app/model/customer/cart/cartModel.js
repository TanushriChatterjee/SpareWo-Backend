const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Cart = sequelize.define('cart', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        productId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        selectedCartProduct: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
            defaultValue: 0
        }
    });

    return Cart;
};
