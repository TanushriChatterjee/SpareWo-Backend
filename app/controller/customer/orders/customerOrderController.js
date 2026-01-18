const customerOrderService = require('../../../service/customer/orders/customerOrderService');

async function createCustomerOrder(req, res) {
    try {
        const { userId } = req.params;

        const order = await customerOrderService.createCustomerOrder(userId);

        res.status(order.status).json(order);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function getOrderDetails(req, res) {
    try {
        const { userId } = req.params;
        const order = await customerOrderService.getUserOrderDetails(userId);

        res.status(order.status).json(order);

    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function orderStatusUpdate(req, res) {
    try {
        const { orderId } = req.params;
        const data = req.body;
        const response = await customerOrderService.orderStatusUpdate(orderId, data);
        res.status(response.status).json(response);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function getNotificationById(req, res) {
    const userId = req.params.userId;
    try {
        const response = await customerOrderService.getNotificationById(userId);
        res.status(response.status).json(response);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = { createCustomerOrder, getOrderDetails, orderStatusUpdate, getNotificationById };