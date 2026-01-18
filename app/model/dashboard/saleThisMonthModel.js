// const { QueryTypes } = require('sequelize');
// const db  = require('../../../config/database');

// module.exports = todayOrder;

// async function todayOrder(merchant_id) {
//     const currentDate = new Date();
//     const formattedDate = currentDate.toISOString().split('T')[0];


//   const todayOrder = await db.sequelize.query("SELECT * FROM orders WHERE DATE_FORMAT(order_date, '%Y-%m') = DATE_FORMAT(" +CURRENT_DATE() + ", '%Y-%m')",  
//   {type: QueryTypes.SELECT });

//   return todayOrder;
// }