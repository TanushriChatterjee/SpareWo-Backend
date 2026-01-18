const transactionService = require("../../../service/customer web/my account/transactionService");

async function getTransactionDetails(req, res) {
    try {
        const { userId } = req.params;
        const transaction = await transactionService.getUserTransactionDetails(userId);

        res.status(transaction.status).json(transaction);

    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function filterTransactions(req, res) {
    try {
        const { userId } = req.params;
        const filters = req.query;

        const transaction = await transactionService.filterTransactions(userId, filters);

        res.status(transaction.status).json(transaction);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function transactionStatusUpdate(req, res) {
    try {
        const { transactionId } = req.params;
        const data = req.body;
        const response = await transactionService.transactionStatusUpdate(transactionId, data);
        res.status(response.status).json(response);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function searchTransactions(req, res) {
    try {
        const { userId } = req.params;
        const query = req.query;

        const transaction = await transactionService.searchTransactions(userId, query);

        res.status(transaction.status).json(transaction);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = { getTransactionDetails, filterTransactions, transactionStatusUpdate, searchTransactions };