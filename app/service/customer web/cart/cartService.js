const db = require('../../../../config/database');

const updateUserSelectedCartProduct = async (userId, productId = null) => {
    try {
        let whereCondition = { userId };

        if (productId !== null) {
            whereCondition.productId = productId;
        }

        const carts = await db.cart.findAll({ where: whereCondition });

        if (!carts || carts.length === 0) {
            return { status: 404, msg: 'No carts found' };
        }

        for (const cart of carts) {
            const product = await db.product.findByPk(cart.productId);
            if (!product) {
                await cart.destroy();
            } else {
                cart.selectedCartProduct = 1;
                await cart.save();
            }
        }

        return { status: 200, msg: 'Selected Cart Products updated successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
};

async function viewSelectedCart(userId) {
    try {
        const cartItems = await db.cart.findAll({
            where: { userId, selectedCartProduct: 1 },
        });

        if (!cartItems || cartItems.length === 0) {
            return { status: 404, msg: 'Cart not found for the user', data: [] };
        }

        let totalPrice = 0;
        const cartDetails = [];
        const invalidCartIds = [];

        for (const cartItem of cartItems) {
            const product = await db.product.findByPk(cartItem.productId);
            if (!product) {
                invalidCartIds.push(cartItem.id);
            } else {
                const cartDetail = {
                    userId: parseInt(userId),
                    productId: product.id,
                    productImg: product.product_img,
                    productName: product.title,
                    in_stock: product.in_stock,
                    quantity: cartItem.quantity,
                    price: product.selling_price * parseInt(cartItem.quantity),
                };
                totalPrice += cartDetail.price;
                cartDetails.push(cartDetail);
            }
        }

        if (invalidCartIds.length > 0) {
            await db.cart.destroy({ where: { id: invalidCartIds } });
        }

        const modifiedCartDetails = cartDetails.map(detail => {
            const defaultValues = getDefaultProductValues();
            Object.keys(detail).forEach(key => {
                if (detail[key] === null) {
                    detail[key] = defaultValues[key];
                }
            });
            return detail;
        });
        return { status: 200, msg: "Cart Details fetched successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: modifiedCartDetails, totalPrice };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

function getDefaultProductValues() {
    return {
        userId: 0,
        productId: 0,
        productImg: "",
        productName: "",
        in_stock: 0,
        quantity: 0,
        price: 0,
    };
}

module.exports = { updateUserSelectedCartProduct, viewSelectedCart };