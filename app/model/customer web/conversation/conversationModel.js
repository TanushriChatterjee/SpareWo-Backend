const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const Conversation = sequelize.define("conversation", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        members: {
            type: DataTypes.STRING,
            allowNull: true
        }
    });

    return Conversation;
};