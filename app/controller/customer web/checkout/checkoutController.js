const customerOrderService = require("../../../service/customer web/checkout/checkoutService");

async function createCustomerOrder(req, res) {
    try {
        const { userId } = req.params;

        const order = await customerOrderService.createCustomerOrder(userId);

        res.status(order.status).json(order);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function updateOrderAddress(req, res) {
    try {
        const { orderId } = req.params;
        const { newAddress, isHomeAddress, isOfficeAddress } = req.body;

        const order = await customerOrderService.updateOrderAddress(orderId, newAddress, isHomeAddress, isOfficeAddress);

        res.status(order.status).json(order);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = { createCustomerOrder, updateOrderAddress };