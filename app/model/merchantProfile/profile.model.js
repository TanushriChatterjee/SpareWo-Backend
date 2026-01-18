const { DataTypes } = require("sequelize");

module.exports = profile;

function profile(sequelize) {
  const attributes = {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "",
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "",
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "",
      // unique: true,
      validate: {
        isEmail: true,
      },
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "",
    },
    businessName: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "",
    },
    productsSold: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    pis: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    ps: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    shopAddress: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "",
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    profileImg: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "",
    },
    password: { type: DataTypes.STRING, allNull: true,defaultValue: "" },
    token: { type: DataTypes.TEXT, allowNull: true,defaultValue: "" },
  };

  return sequelize.define("profile", attributes);
}
