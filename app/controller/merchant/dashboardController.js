const dashboardService = require("../../service/merchant/dashboardService");

module.exports = {
  getNewlyAddedProductById,
  getNotificationById,
  getFeaturedMessageById,
};

async function getNewlyAddedProductById(req, res) {
  const userId = req.params.userId;
  try {
    const response = await dashboardService.getNewlyAddedProductById(userId);
    res.status(response.status).json(response);
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
}

async function getNotificationById(req, res) {
  const userId = req.params.userId;
  try {
    const response = await dashboardService.getNotificationById(userId);
    res.status(response.status).json(response);
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
}

async function getFeaturedMessageById(req, res) {
  const userId = req.params.userId;
  try {
    const response = await dashboardService.getFeaturedMessageById(userId);
    res.status(response.status).json(response);
  } catch (error) {
    res.status(500).json({ status: 500, msg: error.message });
  }
}
