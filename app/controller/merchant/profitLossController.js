const profitLossService = require('../../service/merchant/profitLossService');

module.exports = {
  getProfitLoss
};

async function getProfitLoss(req, res) {
    const merchant_id = req.params.merchantId
    const profitLoss = await profitLossService.getProfitLoss(merchant_id);
    // res.status(200).json(profitLoss);
    const totalCostPrice = profitLoss.totalCostPrice;
    const totalOrderAmount = profitLoss.totalOrderAmount;
    const profitLossData = parseInt(totalOrderAmount - totalCostPrice);
    if (profitLossData > 0) {
        res.status(200).json({"Profit": profitLossData});
    } else if (profitLossData < 0) {
        res.status(200).json({"Loss": -profitLossData});
    } else {
        res.status(200).json({"Profit":profitLossData});
    }

}