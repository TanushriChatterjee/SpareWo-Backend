const searchProductService = require('../../../service/customer web/home/searchProductsService');

async function searchProducts(req, res) {
    try {
        const { brand, partName, partNumber } = req.query;

        const result = await searchProductService.searchProducts({ brand, partName, partNumber });

        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = { searchProducts };
