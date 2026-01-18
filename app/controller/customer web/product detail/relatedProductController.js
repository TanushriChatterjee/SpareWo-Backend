const relatedProductService = require("../../../service/customer web/product detail/relatedProductService");

async function fetchRelatedProduct(req, res) {
    try {
        const { productId } = req.params;
        const items = await relatedProductService.getProductsByCategory(productId);
        res.status(items.status).json(items);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function fetchUserRelatedProduct(req, res) {
    try {
        const { productId, userId } = req.params;
        const items = await relatedProductService.getUserRelatedProducts(productId, userId);
        res.status(items.status).json(items);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function getRelatedProductsByMerchantId(req, res) {
    try {
        const { productId } = req.params;
        const items = await relatedProductService.getRelatedProductsByMerchantId(productId);
        res.status(items.status).json(items);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = {fetchRelatedProduct, fetchUserRelatedProduct, getRelatedProductsByMerchantId};