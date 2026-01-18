const wishlistService = require('../../../service/customer/wishlist/wishListService');

async function addToWishlist(req, res) {
    try {
        const wishlistItem = await wishlistService.addToWishlist(req.body);
        res.status(wishlistItem.status).json(wishlistItem);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function viewWishlist(req, res) {
    try {
        const { userId } = req.params;

        const wishlistDetails = await wishlistService.viewWishlist(userId);

        res.status(wishlistDetails.status).json(wishlistDetails);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function deletewishlistItem(req, res, next) {
    try {
        const { userId, productId } = req.params;
        const result = await wishlistService.deleteWishlistItem(userId, productId);
        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = {
    addToWishlist,
    viewWishlist,
    deletewishlistItem
};
