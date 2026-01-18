const {todayOrder, todayRevenue} = require('../../model/dashboard/todayOrderModel');

module.exports = {
    getTodayOrder,
    getTodayRevenue,
};

  async function getTodayOrder(merchant_id) {
    try {
      const todayOrders = await todayOrder(merchant_id);
      return todayOrders;
    } catch (error) {
      throw error;
    }
  }
  async function getTodayRevenue(merchant_id) {
    try {
      const todayRevenues = await todayRevenue(merchant_id);
      return todayRevenues;
    } catch (error) {
      throw error;
    }
  }