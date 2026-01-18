const { DataTypes } = require("sequelize");

module.exports = services;

function services(sequelize) {
  const attributes = {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    serviceRequest: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: ""
    },
    carBrand: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: ""
    },
    carModel: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: ""
    },
    carYOM: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    merchantID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    attendentName: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: ""
    },
    attendentTelNumber: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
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
  };
  return sequelize.define("services", attributes);
}
