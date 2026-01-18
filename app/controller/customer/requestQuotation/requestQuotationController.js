const requestQuotationService = require("../../../service/customer/requestQuotation/requestQuotationService");

async function createRequestQuotation(req, res) {
    try {
        const { userId } = req.params;
        const quotationResponse = await requestQuotationService.createRequestQuotation(userId, req.body);

        res.status(quotationResponse.status).json(quotationResponse);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function viewRequestQuotationById(req, res) {
    try {
        const { userId } = req.params;
        const quotationResponse = await requestQuotationService.viewRequestQuotationById(userId);
        if (!quotationResponse) {
            return { status: 404, msg: 'User not found', data: null };
        }

        res.status(quotationResponse.status).json(quotationResponse);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function requestQuotationStatusUpdate(req, res) {
    try {
        const { quotationId } = req.params;
        const data = req.body;
        const response = await requestQuotationService.requestQuotationStatusUpdate(quotationId, data);
        res.status(response.status).json(response);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function getNotificationById(req, res) {
    const { userId } = req.params;
    try {
        const response = await requestQuotationService.getNotificationById(userId);
        res.status(response.status).json(response);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}


module.exports = { createRequestQuotation, viewRequestQuotationById, requestQuotationStatusUpdate, getNotificationById };
