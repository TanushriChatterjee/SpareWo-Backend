const brandsService = require('../../../service/customer web/home/brandsService');

async function getAllBrands(req, res) {
    try {
        const result = await brandsService.getAllBrands();
        return res.status(result.status).json(result);
    } catch (error) {
        return res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = { getAllBrands };
