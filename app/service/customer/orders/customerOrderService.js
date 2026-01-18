const db = require('../../../../config/database');

async function createCustomerOrder(userId) {
    try {
        const user = await db.user.findByPk(userId, {
            attributes: ['id', 'name', 'address']
        });

        if (!user) {
            return { status: 404, msg: 'User not found' };
        }

        const cartProducts = await db.cart.findAll({
            where: { userId },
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
                    address: user.address,
                    payment_date: Date.now()
                };
                orderProducts.push(orderProduct);
                totalAmount += orderProduct.totalAmount;

                const updatedStock = Math.max(0, product.in_stock - cartProduct.quantity);
                await db.product.update({ in_stock: updatedStock }, { where: { id: product.id } });
            }
        }

        if (orderProducts.length === 0) {
            return { status: 404, message: 'No valid products found in the cart' };
        }

        await db.customer_order.bulkCreate(orderProducts, { returning: true });

        await db.cart.destroy({ where: { userId } });

        return { status: 200, msg: 'Order created successfully' };

    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function getUserOrderDetails(userId) {
    try {
        const orders = await db.customer_order.findAll({
            where: { userId },
            attributes: ['id', 'productId', 'quantity', 'totalAmount', 'order_date', 'order_status', 'payment_method', 'payment_status', 'address'],
        });

        if (!orders || orders.length === 0) {
            return { status: 404, msg: 'No orders found for the user', data: null };
        }

        const validOrderDetails = [];
        const invalidOrderIds = [];

        for (const order of orders) {
            const product = await db.product.findByPk(order.productId);
            if (!product) {
                invalidOrderIds.push(order.id);
            } else {
                const orderDetail = {
                    id: order.id,
                    productId: order.productId,
                    quantity: order.quantity,
                    totalAmount: order.totalAmount,
                    order_status: order.order_status,
                    order_date: order.order_date,
                    payment_method: order.payment_method,
                    payment_status: order.payment_status,
                    address: order.address,
                    productImg: product.product_img,
                    productName: product.title,
                    sellingPrice: product.selling_price,
                };
                validOrderDetails.push(orderDetail);
            };
        };

        if (invalidOrderIds.length > 0) {
            await db.customer_order.destroy({ where: { id: invalidOrderIds } });
        }

        const modifiedOrdersWithProductDetails = validOrderDetails.map(order => {
            const defaultValues = getDefaultOrderValues();
            Object.keys(order).forEach(key => {
                if (order[key] === null) {
                    order[key] = defaultValues[key];
                }
            });
            return order;
        });

        return { status: 200, msg: 'Orders found', baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: modifiedOrdersWithProductDetails };
    } catch (error) {
        return { status: 500, msg: error.message, data: null };
    }
}

async function orderStatusUpdate(orderId, data) {
    try {
        const order = await db.customer_order.findByPk(orderId);
        if (!order) {
            return { status: 404, msg: `Order not found` };
        }
        await db.customer_order.update(
            {
                order_status: data.order_status,
            },
            {
                where: { id: orderId },
            }
        );
        return { status: 200, msg: "status updated" };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function getNotificationById(userId) {
    try {
        const orders = await db.customer_order.findAll({
            attributes: ["id", "productId", "order_status", "address"],
            where: { userId },
        });

        const invalidOrderIds = [];


        if (orders.length > 0) {
            const orderDetails = await Promise.all(orders.map(async order => {
                const product = await db.product.findByPk(order.productId);
                if (!product) {
                    invalidOrderIds.push(order.id);
                } else {
                    return {
                        orderId: order.id,
                        order_status: getOrderStatusCustomerMessage(order.order_status),
                        productId: order.productId,
                        productImg: product.product_img,
                        partNumber: product.part_number,
                        productName: product.name,
                        category: product.categories,
                        brand: product.brand,
                        yom: product.yom,
                        location: order.address,
                    };
                }
            }));

            if (invalidOrderIds.length > 0) {
                await db.customer_order.destroy({ where: { id: invalidOrderIds } });
            }

            const modifiedOrderDetails = orderDetails.map(order => {
                const defaultValues = getDefaultOrderValues();
                Object.keys(order).forEach(key => {
                    if (order[key] === null) {
                        order[key] = defaultValues[key];
                    }
                });
                return order;
            });

            return { status: 200, msg: "Order Notification fetched successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: modifiedOrderDetails };
        } else {
            return { status: 404, msg: "No orders found for the user", data: null };
        }
    } catch (error) {
        return { status: 500, msg: error.message, data: null };
    }
}

function getOrderStatusCustomerMessage(status, address) {
    switch (status) {
        case "Pending":
            return "Your order is pending approval.";
        case "Approved":
            return "Your order has been approved and is now ready for shipping.";
        case "Shipped":
            return `Your order has been shipped and is on its way to ${address}.`;
        case "Delivered":
            return `Your order has been successfully delivered to ${address}`;
        case "Failed":
            return "We regret to inform you that there was an issue processing your order. Please contact customer support for assistance.";
        default:
            return "Invalid status.";
    }
}

function getDefaultOrderValues() {
    return {
        id: 0,
        productId: 0,
        quantity: 0,
        totalAmount: 0,
        orderId: 0,
        order_status: "",
        order_date: new Date().toISOString().split('T')[0],
        payment_method: "",
        payment_status: "",
        location: "",
        productImg: "",
        productName: "",
        sellingPrice: "",
        brand: "",
        model: [],
        categories: "",
        yom: [],
    };
}

module.exports = { createCustomerOrder, getUserOrderDetails, orderStatusUpdate, getNotificationById };