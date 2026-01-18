const cartService = require('../../../service/customer/cart/cartService');

async function addToCart(req, res, next) {
    try {
        const cartItem = await cartService.addToCart(req.body);
        res.status(cartItem.status).json(cartItem);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function viewCart(req, res, next) {
    try {
        const { userId } = req.params;

        const cartDetails = await cartService.viewCart(userId);

        res.status(cartDetails.status).json(cartDetails);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message});
    }
}

async function updateCartItemQuantity(req, res, next) {
    try {
        const { userId, productId } = req.params;
        const { operation } = req.body;

        const result = await cartService.updateCartItemQuantity(userId, productId, operation);

        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function deleteCartItem(req, res, next) {
    try {
        const { userId, productId } = req.params;
         const user = db.user.findByPk(userId);
        if (!user) {
            return { status: 404, msg: "User not found" };
        }
        const result = await cartService.deleteCartItem(userId, productId);
        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = {
    addToCart,
    viewCart,
    updateCartItemQuantity,
    deleteCartItem
};
