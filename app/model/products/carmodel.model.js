const { QueryTypes } = require('sequelize');
const db  = require('../../../config/database');

module.exports = carBrand;

async function carBrand() {

  const car_models = await db.sequelize.query("SELECT * FROM `car_models`", 
  {type: QueryTypes.SELECT });

  return car_models;
}
