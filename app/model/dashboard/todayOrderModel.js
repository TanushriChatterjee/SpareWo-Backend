const { QueryTypes } = require('sequelize');
const db  = require('../../../config/database');

module.exports = {
  todayOrder,
  todayRevenue,
};

async function todayOrder(merchant_id) {
    const currentDate = new Date();
    const formattedDate = currentDate.toISOString().split('T')[0];


  const todayOrder = await db.sequelize.query("SELECT * FROM `orders` where order_date = '" + formattedDate + "' and merchant_id='" + merchant_id +"'",  
  {type: QueryTypes.SELECT });

  return todayOrder;
}
async function todayRevenue(merchant_id) {
 const currentDate = new Date();
    const formattedDate = currentDate.toISOString().split('T')[0];

  const todayRevenue = await db.sequelize.query("SELECT * FROM `orders` where order_date = '" + formattedDate + "' and merchant_id='" + merchant_id +"'",  
  {type: QueryTypes.SELECT });
  return todayRevenue;
}