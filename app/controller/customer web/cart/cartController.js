const cartService = require('../../../service/customer web/cart/cartService');

async function updateUserSelectedCartProduct(req, res) {
    try {
        const { userId } = req.params;
        const { productId } = req.body;
        const result = await cartService.updateUserSelectedCartProduct(userId, productId);
        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function viewSelectedCart(req, res) {
    try {
        const { userId } = req.params;

        const cartDetails = await cartService.viewSelectedCart(userId);

        res.status(cartDetails.status).json(cartDetails);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = { updateUserSelectedCartProduct, viewSelectedCart };