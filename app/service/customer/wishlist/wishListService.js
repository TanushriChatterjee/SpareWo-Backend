const db = require('../../../../config/database');

async function addToWishlist(body) {
    try {
        const { userId, productId } = body;
        const user = await db.user.findByPk(userId);
        if (!user) {
            return { status: 404, msg: "User not found" };
        }
        const product = await db.product.findByPk(productId);
        if (!product) {
            return { status: 404, msg: "Product not found" };
        }
        await db.wishlist.create(body);
        return { status: 201, msg: "Wishlist created successfully" };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function viewWishlist(userId) {
    try {
        const wishlistItems = await db.wishlist.findAll({
            where: { userId },
        });

        if (!wishlistItems || wishlistItems.length === 0) {
            return { status: 404, msg: 'Wishlist not found for the user', data: null };
        }

        const wishlistDetails = [];
        const invalidWishlistIds = [];

        for (const wishlistItem of wishlistItems) {
            const product = await db.product.findByPk(wishlistItem.productId);

            if (!product) {
                invalidWishlistIds.push(wishlistItem.id);
            } else {

                const wishlistDetail = {
                    userId: parseInt(userId),
                    productId: product.id,
                    productImg: product.product_img,
                    productName: product.title,
                    price: product.selling_price,
                };
                wishlistDetails.push(wishlistDetail);
            }
        }

        if (invalidWishlistIds.length > 0) {
            await db.wishlist.destroy({ where: { id: invalidWishlistIds } });
        }

        const modifiedWishlistDetails = wishlistDetails.map(detail => {
            const defaultValues = getDefaultProductValues();
            Object.keys(detail).forEach(key => {
                if (detail[key] === null) {
                    detail[key] = defaultValues[key];
                }
            });
            return detail;
        });

        return { status: 200, msg: "Wishlist Details fetched successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: modifiedWishlistDetails };
    } catch (error) {
        return { status: 500, msg: error.message, data: null };
    }
}

async function deleteWishlistItem(userId, productId) {
    try {
        const wishlistItem = await db.wishlist.findOne({
            where: { userId, productId },
        });

        if (!wishlistItem) {
            return { status: 404, msg: 'Wishlist item not found' };
        }

        await wishlistItem.destroy();

        return { status: 200, msg: 'Wishlist item deleted successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

function getDefaultProductValues() {
    return {
        userId: 0,
        productId: 0,
        productImg: "",
        productName: "",
        price: 0,
    };
}

module.exports = {
    addToWishlist,
    viewWishlist,
    deleteWishlistItem
};
