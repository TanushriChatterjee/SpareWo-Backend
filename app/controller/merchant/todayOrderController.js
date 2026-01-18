const todayOrderService = require('../../service/merchant/todayOrderService');


module.exports = {
    todayOrder,
    todayRevenue,
};

async function todayOrder(req, res) {
    const merchant_id  =  req.params.merchantId;
    const todayOrder = await todayOrderService.getTodayOrder(merchant_id);
    const totalorders = todayOrder.length;

    const response = {
        totalorders
    };
    res.send(response);
}
async function todayRevenue(req, res) { 
    const merchant_id  =  req.params.merchantId;
    const todayRevenue = await todayOrderService.getTodayRevenue(merchant_id);
    let totalOrderAmount = 0;
    for (const item of todayRevenue) {
        totalOrderAmount += parseInt(item.order_amount);
    }
    res.status(200).json({ "todayRevenue": totalOrderAmount });
}