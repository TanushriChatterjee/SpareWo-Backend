const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const Message = sequelize.define("message", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        conversationId: {
            type: DataTypes.STRING,
            allowNull: true
        },
        senderId: {
            type: DataTypes.STRING,
            allowNull: true
        },
        message: {
            type: DataTypes.STRING,
            allowNull: true
        },
        img: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "",
        },
        datetime: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    });

    return Message;
};