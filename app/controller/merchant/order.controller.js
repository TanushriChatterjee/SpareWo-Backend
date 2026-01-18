const express = require("express");
const router = express.Router();
const upload = require("../../../config/multerConfig");
const validator = require("../../middleware/validator");

const orderService = require("../../service/merchant/order.service");

router.post("/createOrder", upload.single("product_img"), validator.createMerchantOrderSchema, createOrder);
router.get("/showOrder/:orderId", showOrder);
router.get("/showOrderByMerchantId/:merchantId", showOrderByMerchantId);
router.get("/showOrder", showAllOrder);
router.get("/thisMonthSales/:merchantId", showThisMonthOrdersByMerchant);
router.put("/update-status/:orderId", validator.updateMerchantOrderStatusSchema, orderStatusUpdate);

module.exports = router;
async function createOrder(req, res, next) {
  const orderData = req.body;
  const productImage = req.file;
  orderData.product_img = productImage ? productImage.filename : null;
  orderData.order_id = generateUniqueOrderId();
  await orderService
    .createOrder(orderData)
    .then((result) => {
      res.status(200).json(result);
    })
    .catch(next);
}

async function showOrder(req, res, next) {
  const orderId = req.params.orderId;
  await orderService.showOrder(orderId).then((result) => {
    res.status(200).json(result);
  });
}
async function showAllOrder(req, res, next) {
  await orderService.showAllOrder().then((result) => {
    res.status(200).json(result);
  });
}

async function showThisMonthOrdersByMerchant(req, res, next) {
  const currentDate = new Date();
  const merchantId = req.params.merchantId;
  await orderService
    .thisMonthOrdersByMerchant(currentDate, merchantId)
    .then((result) => {
      res.status(200).json({ sales_month: result.length });
    });
}
async function showOrderByMerchantId(req, res, next) {
  const merchantId = req.params.merchantId;
  await orderService.showAllOrderByMerchant(merchantId).then((result) => {
    res.status(200).json(result);
  });
}
async function orderStatusUpdate(req, res) {
  try {
    const orderId = req.params.orderId;
    const data = req.body;
    const resp = await orderService.orderStatusUpdate(orderId, data);
    res.status(resp.status).json(resp);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
// ---------------------------------------------------------------------------------------------------------------------------
function generateUniqueOrderId() {
  const orderIdLength = 4;
  let orderId = "";
  while (orderId.length < orderIdLength) {
    orderId += Math.floor(Math.random() * 10); // Generate a random digit (0-9)
  }
  return orderId;
}
