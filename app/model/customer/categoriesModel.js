const { DataTypes } = require('sequelize')

module.exports = category;

function category(sequelize) {
    const attributes = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        category: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        categoryimg: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        
    }
    return sequelize.define("category", attributes);
}