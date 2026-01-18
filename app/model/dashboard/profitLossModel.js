const { QueryTypes } = require('sequelize');
const db = require('../../../config/database');

module.exports = {
  profitLoss,
};

async function profitLoss(merchant_id) {
  try {
    const orders = await db.sequelize.query(
      `SELECT product_id, qty, order_amount FROM orders WHERE merchant_id = '${merchant_id}' AND order_condition = 1;`,
      {
        type: QueryTypes.SELECT,
      }
    );

    let totalCostPrice = 0;
    let totalOrderAmount = 0;
    for (const item of orders) {
      const productId = parseInt(item.product_id, 10);
      const qty = parseInt(item.qty, 10);
      const orderAmount = parseFloat(item.order_amount);
      const product = await db.product.findByPk(productId);

      if (product) {
         const costPrice = (product.selling_price)/1.3;
        const productCost = costPrice * qty;
        totalCostPrice += productCost;
        totalOrderAmount += orderAmount;
      }
    }

    return { totalCostPrice, totalOrderAmount };
  } catch (error) {
    throw error;
  }
}
