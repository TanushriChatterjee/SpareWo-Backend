const recentlySearchedProductService = require("../../../../service/customer/user/recentlySearchedProd/recentlySearchedProdService")
const db = require('../../../../../config/database');

async function getRecentlySearchedProductsById(req, res) {
    try {
        const { userId } = req.params;

        const user = await db.user.findByPk(userId);
        if (!user) {
            return res.status(404).json({ status: 404, msg: 'User not found' });
        }

        const product = await recentlySearchedProductService.getRecentlySearchedProducts(userId);

        if (!product) {
            return res.status(404).json({ status: 404, msg: 'Product not found', data: [] });
        }
        res.status(product.status).json(product );
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = { getRecentlySearchedProductsById };