const db = require('../../../../config/database');

async function addToCart(body) {
    try {
        const { userId, productId, quantity } = body;

        const user = await db.user.findByPk(userId);
        if (!user) {
            return { status: 404, msg: "User not found" };
        }
        const product = await db.product.findByPk(productId);
        if (!product) {
            return { status: 404, msg: "Product not found" };
        }
        if (quantity > product.in_stock) {
            return { status: 400, msg: "Quantity is greater than the stock present" }
        }

        const existingCartItem = await db.cart.findOne({
            where: {
                userId,
                productId,
            },
        });

        if (existingCartItem) {
            existingCartItem.quantity += quantity;
            await existingCartItem.save();
            return { status: 200, msg: `Product already exist, just increasing the quantity by ${quantity}` };
        } else {
            await db.cart.create(body);

            return { status: 201, msg: "Cart created successfully" };
        }
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function viewCart(userId) {
    try {
        const cartItems = await db.cart.findAll({
            where: { userId },
        });

        if (!cartItems || cartItems.length === 0) {
            return { status: 404, msg: 'Cart not found for the user', data: null };
        }

        let totalPrice = 0;
        const validCartDetails = [];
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
                validCartDetails.push(cartDetail);
            }
        }

        if (invalidCartIds.length > 0) {
            await db.cart.destroy({ where: { id: invalidCartIds } });
        }

        const modifiedCartDetails = validCartDetails.map(detail => {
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
        return { status: 500, msg: error.message, data: null };
    }
}

async function updateCartItemQuantity(userId, productId, operation) {
    try {
        const cartItem = await db.cart.findOne({
            where: { userId, productId },
        });

        if (!cartItem) {
            return { status: 404, msg: 'Cart item not found' };
        }

        const product = await db.product.findByPk(cartItem.productId, {
            attributes: ['in_stock'],
        });

        if (!product) {
            return { status: 404, msg: 'Product not found' };
        }

        let newQuantity = cartItem.quantity;

        if (operation === 'increase') {
            newQuantity++;
        } else if (operation === 'decrease') {
            if (newQuantity > 1) {
                newQuantity--;
            } else {
                return { status: 400, msg: 'Quantity cannot be less than 1' };
            }
        }

        if (newQuantity > product.in_stock) {
            return { status: 400, msg: `Quantity cannot be more than ${product.in_stock}` };
        }

        await cartItem.update({ quantity: newQuantity });

        return {
            status: 200,
            msg:
                operation === 'increase'
                    ? 'Cart item quantity increased successfully'
                    : 'Cart item quantity decreased successfully',
        };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function deleteCartItem(userId, productId) {
    try {
        const cartItem = await db.cart.findOne({
            where: { userId, productId },
        });

        if (!cartItem) {
            return { status: 404, msg: 'Cart item not found' };
        }

        await cartItem.destroy();

        return { status: 200, msg: 'Cart item deleted successfully' };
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
        in_stock: 0,
        quantity: 0,
        price: 0,
    };
}

module.exports = {
    addToCart,
    viewCart,
    updateCartItemQuantity,
    deleteCartItem,
};