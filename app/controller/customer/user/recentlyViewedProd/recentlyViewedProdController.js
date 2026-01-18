const recentlyViewedProdService = require("../../../../service/customer/user/recentlyViewedProd/recentlyViewedProdService");
const db = require('../../../../../config/database');

async function getRecentlyViewedProductsById(req, res) {
    try {
        const { userId } = req.params;

        const user = await db.user.findByPk(userId);
        if (!user) {
            return res.status(404).json({ status: 404, msg: 'User not found', data:[] });
        }

        const product = await recentlyViewedProdService.getRecentlyViewedProducts(userId);

        if (!product) {
            return res.status(404).json({ status: 404, msg: 'Product not found', data: [] });
        }
        res.status(product.status).json(product);
    } catch (error) {
        res.status(500).json({status: 500, msg: error.msg });
    }
}

module.exports = { getRecentlyViewedProductsById };