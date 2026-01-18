const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const RecentlySearchedProduct = sequelize.define('recentlysearchedproduct', {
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
            type: DataTypes.JSON,
            allowNull: true,
        },
    });

    return RecentlySearchedProduct;
};
