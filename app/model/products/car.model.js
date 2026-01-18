
const { QueryTypes } = require('sequelize');
const db  = require('../../../config/database');

module.exports = carBrand;

async function carBrand() {

  const car_brand = await db.sequelize.query("SELECT * FROM `car_brand`", 
  {type: QueryTypes.SELECT });

  return car_brand;
}
