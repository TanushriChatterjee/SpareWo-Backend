const db = require('../../../../config/database');

async function createCustomerOrder(userId) {
    try {
        const user = await db.user.findByPk(userId, {
            attributes: ['id', 'name', 'selectedAddress']
        });

        if (!user) {
            return { status: 404, msg: 'User not found' };
        }

        const cartProducts = await db.cart.findAll({
            where: { userId, selectedCartProduct: 1 },
        });

        if (!cartProducts || cartProducts.length === 0) {
            return { status: 404, msg: 'Cart is empty' };
        }

        const orderProducts = [];
        let totalAmount = 0;

        for (const cartProduct of cartProducts) {
            const product = await db.product.findByPk(cartProduct.productId);
            if (!product) {
                await cartProduct.destroy();
            } else {
                const orderProduct = {
                    userId,
                    userName: user.name,
                    productId: product.id,
                    quantity: cartProduct.quantity,
                    totalAmount: product.selling_price * cartProduct.quantity,
                    order_status: "Pending",
                    order_date: Date.now(),
                    payment_method: "POD",
                    payment_status: "Pending",
                    address: user.selectedAddress,
                    payment_date: Date.now()
                };
                orderProducts.push(orderProduct);
                totalAmount += orderProduct.totalAmount;

                const updatedStock = Math.max(0, product.in_stock - cartProduct.quantity);
                await db.product.update({ in_stock: updatedStock }, { where: { id: product.id } });
            }
        }

        if (orderProducts.length === 0) {
            return { status: 404, msg: 'No valid products found in the cart' };
        }

        await db.customer_order.bulkCreate(orderProducts, { returning: true });

        await db.cart.destroy({ where: { userId, selectedCartProduct: 1 } });

        return { status: 200, msg: 'Order created successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function updateOrderAddress(orderId, newAddress, isHomeAddress, isOfficeAddress) {
    try {
        const order = await db.customer_order.findByPk(orderId);
        if (!order) {
            return { status: 404, msg: 'Order not found' };
        }

        const userId = order.userId;
        let updateFields = { address: newAddress };

        if (isHomeAddress) {
            updateFields = { ...updateFields, homeAddress: newAddress };
        } else if (isOfficeAddress) {
            updateFields = { ...updateFields, officeAddress: newAddress };
        }

        await db.customer_order.update(updateFields, { where: { id: orderId } });

        let selectedAddress = newAddress;
        if (isHomeAddress) {
            await db.user.update({ selectedAddress, homeAddress: newAddress }, { where: { id: userId } });
        } else if (isOfficeAddress) {
            await db.user.update({ selectedAddress, officeAddress: newAddress }, { where: { id: userId } });
        }

        return { status: 200, msg: 'Address updated successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

module.exports = { createCustomerOrder, updateOrderAddress };