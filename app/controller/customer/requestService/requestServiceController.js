const requestService = require("../../../service/customer/requestService/requestService");

async function createRequestService(req, res) {
    try {
        const { userId, serviceRequest } = req.params;
        const serviceResponse = await requestService.createServiceRequest(userId,serviceRequest, req.body);

        res.status(serviceResponse.status).json(serviceResponse);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function viewRequestServiceById(req, res) {
    try {
        const { userId } = req.params;
        const serviceResponse = await requestService.viewRequestServiceById(userId);
        res.status(serviceResponse.status).json(serviceResponse);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function requestServiceStatusUpdate(req, res) {
    try {
        const { serviceId } = req.params;
        const data = req.body;
        const response = await requestService.requestServiceStatusUpdate(serviceId, data);
        res.status(response.status).json(response);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function getNotificationById(req, res) {
    const {userId} = req.params;
    try {
        const response = await requestService.getNotificationById(userId);
        res.status(response.status).json(response);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = {createRequestService, viewRequestServiceById, requestServiceStatusUpdate, getNotificationById};