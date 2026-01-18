const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const RatingReview = sequelize.define('rating_review', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        productId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue:""
        },
        rating: {
            type: DataTypes.FLOAT,
            allowNull: false
        },
        review: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue:""
        },
        images: {
            type: DataTypes.JSON,
            allowNull: true,
        }
    });

    return RatingReview;
};
