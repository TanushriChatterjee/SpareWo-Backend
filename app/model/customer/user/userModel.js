const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

module.exports = (sequelize) => {
    const User = sequelize.define('user', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        profileImg: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "",
        },
        name: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "",
        },
        email: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "",
            // unique: true,
            validate: {
                isEmail: true,
            },
        },
        password: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "",
        },
        countryCode: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "+256"
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "",
        },
        dob: {
            type: DataTypes.DATEONLY,
            allowNull: true,
            defaultValue: () => new Date().toISOString().split('T')[0],
        },
        gender: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "male",
        },
        cars: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "",
        },
        address: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "",
        },
        selectedAddress: {
            type:DataTypes.STRING,
            allowNull:true,
            defaultValue: "",
        },
        homeAddress: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "",
        },
        officeAddress: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "",
        },
        idToken: { type: DataTypes.STRING, allowNull: true },
    });

    User.beforeCreate(async (user) => {
        if (user.password) {
            const hashedPassword = await bcrypt.hash(user.password, 10);
            user.password = hashedPassword;
        }
    });

    return User;
};