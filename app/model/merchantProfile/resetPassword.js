// models/resetPassword.js
const { DataTypes } = require('sequelize');
// const sequelize = require('../../../config/database');

function resetPassword(sequelize){
const attributes =  {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue:0
  },
  token: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue:""
  },
  expirationDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
}
return sequelize.define('resetPassword', attributes);
}

module.exports = resetPassword;
