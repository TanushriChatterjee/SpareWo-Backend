const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const RequestQuotation = sequelize.define('requestquotation', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        userId: {
            type: DataTypes.INTEGER,
            allNull: false
        },
        cars: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue:""
        },
        brand : { 
            type: DataTypes.STRING , 
            allNull: false,
            defaultValue:"" 
        },
        model : {
            type: DataTypes.STRING , 
            allNull : false,
        },
        partName : {
            type: DataTypes.STRING , 
            allNull : false,
        },
        partModel : {
            type: DataTypes.STRING , 
            allNull : false,
            defaultValue:""
        },
        partNumber : {
            type: DataTypes.STRING , 
            allNull : false,
            defaultValue:""
        },
        partDescription : {
            type: DataTypes.STRING , 
            allNull : false,
            defaultValue:""
        },
        name : { 
            type: DataTypes.STRING , 
            allNull: false,
            defaultValue:"" 
        },
        countryCode: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "+256"
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            // unique: true,
            validate: {
                isEmail: true,
            },
            defaultValue:""
        },
        deliveryLocation: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue:""
        },
        quotationStatus: {
            type: DataTypes.ENUM(
                "Pending",
                "Approved",
                "In-Progress",
                "Ready",
                "Rejected"
            ),
            defaultValue: "Pending",
        },
    });
    return RequestQuotation;
};