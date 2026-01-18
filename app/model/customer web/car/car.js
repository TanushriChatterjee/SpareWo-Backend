const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Car = sequelize.define('customer_car', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.INTEGER,
            allNull: true
        },
        carImg: {
            type: DataTypes.STRING,
            allNull: true,
            defaultValue: ""
        },
        title: {
            type: DataTypes.STRING,
            allNull: true,
            defaultValue:""
        },
        brand: {
            type: DataTypes.STRING,
            allNull: true,
            defaultValue:""
        },
        model: {
            type: DataTypes.STRING,
            allNull: true,
            defaultValue:""
        },
        yom: {
            type: DataTypes.STRING,
            allNull: true,
            defaultValue:""
        },
        plateNumber: {
            type: DataTypes.STRING,
            allNull: true,
            defaultValue:""
        },
        selectedCar: {
            type:DataTypes.STRING,
            allowNull:true,
            defaultValue:""
        },
    })
    return Car;
}