const profitLossModel = require('../../model/dashboard/profitLossModel');

module.exports = {
    getProfitLoss,
}

async function getProfitLoss(merchant_id) {
    try {
        const data = await profitLossModel.profitLoss(merchant_id);
        return data;
    } catch (error) {
        throw error;
    }
}