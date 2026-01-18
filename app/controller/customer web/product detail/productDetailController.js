const productDetailService = require("../../../service/customer web/product detail/productDetailService");

async function fetchProductDetail(req, res) {
    try {
        const { productId } = req.params;
        const items = await productDetailService.getProductById(productId);
        res.status(items.status).json(items);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = {fetchProductDetail};