const express = require('express');
const verifytoken = require('./../app/middleware/verifyToken')
const resetPasswordController = require("./../app/controller/merchant/resetPassword.controller");
const todayOrderController = require("./../app/controller/merchant/todayOrderController");
const profitLossController = require("./../app/controller/merchant/profitLossController");
const incomeExpensesController = require("./../app/controller/merchant/incomeExpensesController");
const mostSoldConrollers = require("./../app/controller/merchant/mostSoldController");
const brandModelController = require("./../app/controller/merchant/brandModelController");
const dashboardController = require("./../app/controller/merchant/dashboardController");
const validator = require("./../app/middleware/validator")
const router = express.Router();
router.use("/login", require("./../app/controller/merchant/login.controller"));
router.use("/product", verifytoken, require("./../app/controller/merchant/product.controller"));
router.use("/order", verifytoken, require("./../app/controller/merchant/order.controller"));
router.use("/cars", verifytoken, require("./../app/controller/merchant/car.controller"));
router.use("/cars", verifytoken, require("./../app/controller/merchant/carModels.controller"));
router.use("/categories", verifytoken, require("./../app/controller/merchant/categories.controller"));
router.use("/merchant", require("./../app/controller/merchant/profile.controller"));
router.use("/years", verifytoken, require("./../app/controller/merchant/years.controller"));
router.use("/services", verifytoken, require("./../app/controller/merchant/serve.controller"));
router.post("/reset-password", validator.requestResetPassword, resetPasswordController.requestPasswordReset);
router.post("/set-password", validator.updatePasswordSchema,resetPasswordController.resetPassword);

router.get("/today-order/:merchantId", verifytoken, todayOrderController.todayOrder);
router.get("/today-revenue/:merchantId", verifytoken, todayOrderController.todayRevenue);
router.get("/profit-loss/:merchantId", verifytoken, profitLossController.getProfitLoss);
router.get("/income-expense/:merchantId", verifytoken, incomeExpensesController.incomeExpenses);
router.get("/most-sold/:merchant_id", verifytoken, mostSoldConrollers.getMostSoldService);
router.get("/brand-model/:brand", verifytoken, brandModelController.getBrandModel);

router.get(
    "/dashboard/newly-added-products/:userId", verifytoken,
    dashboardController.getNewlyAddedProductById
);
router.get(
    "/dashboard/notification/:userId",
    verifytoken,
    dashboardController.getNotificationById
);
router.get(
    "/dashboard/featured-message/:userId",
    verifytoken,
    dashboardController.getFeaturedMessageById
);

module.exports = router;
