const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const RecentlyViewedProduct = sequelize.define('recentlyviewedproduct', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        productId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    });

    return RecentlyViewedProduct;
};
