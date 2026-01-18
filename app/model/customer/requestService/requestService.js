const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const RequestService = sequelize.define('requestservice', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        serviceRequest: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: ""
        },
        serviceType: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: ""
        },
        description: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: ""
        },
        userName: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: ""
        },
        countryCode: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "+256"
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: ""
        },
        email: {
            type: DataTypes.STRING,
            validate: {
                isEmail: true,
            },
        },
        location: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: ""
        },
        fromDate: {
            type: DataTypes.DATEONLY,
            allowNull: true,
        },
        toDate: {
            type: DataTypes.DATEONLY,
            allowNull: true,
        },
        fromTime: {
            type: DataTypes.TIME,
            allowNull: true,
        },
        toTime: {
            type: DataTypes.TIME,
            allowNull: true,
        },
        serviceStatus: {
            type: DataTypes.ENUM(
                "Pending",
                "Approved",
                "In-Progress",
                "Completed",
                "Rejected"
            ),
            defaultValue: "Pending",
        },
    });
    return RequestService;
}