const { QueryTypes } = require('sequelize');
const db  = require('../../../config/database');

module.exports = years;

async function years() {

  const years = await db.sequelize.query("SELECT * FROM `years` LIMIT 100", 
  {type: QueryTypes.SELECT });

  return years;
}