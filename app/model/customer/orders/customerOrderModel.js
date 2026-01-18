const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Order = sequelize.define('customer_order', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        userName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        productId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        totalAmount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        order_date : {
            type : DataTypes.DATEONLY,
            allowNull:false
        },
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
        payment_method: {
            type: DataTypes.ENUM(
                "POD",
                "Credit",
                "Debit"
            ),
            defaultValue: "POD",
        },
        payment_status: {
            type: DataTypes.ENUM(
                "Pending",
                "Success",
                "Failed"
            ),
            defaultValue: "Pending",
        },
        payment_date : {
            type : DataTypes.DATEONLY,
            allowNull:false
        },
        address: {
            type: DataTypes.STRING,
            allowNull: false
        }
    });

    return Order;
};
