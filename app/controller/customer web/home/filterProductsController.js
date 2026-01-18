const filterProductsService = require('../../../service/customer web/home/filterProductsService');

async function filterProducts(req, res) {
    try {
        const { brand, model, partName, partNumber } = req.query;
        const products = await filterProductsService.filterProducts({ brand, model, partName, partNumber });
        return res.status(products.status).json(products);
    } catch (error) {
        return res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = { filterProducts };