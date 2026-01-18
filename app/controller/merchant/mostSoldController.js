const mostSoldService = require('../../service/merchant/mostSoldService');

module.exports = {
    getMostSoldService
}

async function getMostSoldService(req, res, next) {
    const merchant_id = req.params.merchant_id
    try {
        const result = await mostSoldService.getMostSold(merchant_id);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
}