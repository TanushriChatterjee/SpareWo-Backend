const Joi = require("joi");
const validateRequest = require("./validate-request");

module.exports = {
  addProductSchema,
  updateProductSchema,
  userSignupSchema,
  userSigninSchema,
  updateDOBSchema,
  createWishlistSchema,
  updateOrderStatusSchema,
  createRequestQuotationSchema,
  updateQuotationStatusSchema,
  createRequestServiceSchema,
  updateServiceStatusSchema,
  updatePaymentStatusSchema,
  updateUserProfileSchema,
  createBlogSchema,
  createRatingReviewSchema,
  createProfileSchema,
  updateProfileSchema,
  deactivateProfileAccountSchema,
  changePasswordSchema,
  updatePasswordSchema,
  createMerchantOrderSchema,
  updateMerchantOrderStatusSchema,
  requestResetPassword,
  merchantLogin,
  addCustomerCar,
  updateCustomerCar,
  updateSelectedCustomerCar
};

function addProductSchema(req, res, next) {
  const schema = Joi.object({
    title: Joi.string().required(),
    brand: Joi.string().required(),
    model: Joi.array().items(Joi.string()).required(),
    categories: Joi.string().required(),
    in_stock: Joi.number().integer().min(1).required(),
    yom: Joi.array().items(Joi.number().integer()).required(),
    product_condition: Joi.number().integer().required(),
    selling_price: Joi.number().integer().required(),
    merchant_id: Joi.number().integer().required(),
    product_description: Joi.string().required(),
    additional_img: Joi.binary(),
    part_number: Joi.string(),
    part_name: Joi.string(),
    item_sold: Joi.number().integer(),
    isPublished: Joi.string(),
    product_img: Joi.binary(),
  });

  validateRequest(req, res, next, schema);
}

function updateProductSchema(req, res, next) {
  const schema = Joi.object({
    title: Joi.string(),
    brand: Joi.string(),
    model: Joi.array().items(Joi.string()),
    categories: Joi.string(),
    in_stock: Joi.number().integer().min(1),
    yom: Joi.array().items(Joi.number().integer()),
    product_condition: Joi.number().integer(),
    selling_price: Joi.number().integer(),
    merchant_id: Joi.number().integer(),
    product_description: Joi.string(),
    additional_img: Joi.binary(),
    part_number: Joi.string(),
    part_name: Joi.string(),
    item_sold: Joi.number().integer(),
    isPublished: Joi.string(),
  });
  validateRequest(req, res, next, schema);
}

function userSignupSchema(req, res, next) {
  const schema = Joi.object({
    name: Joi.string().default("").regex(/^[A-Za-z]+(?: [A-Za-z]+)*$/),
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  });
  validateRequest(req, res, next, schema);
}

function userSigninSchema(req, res, next) {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  });
  validateRequest(req, res, next, schema);
}

function updateDOBSchema(req, res, next) {
  const schema = Joi.object({
    dob: Joi.date().iso(),
  });
  validateRequest(req, res, next, schema);
}

function updateUserProfileSchema(req, res, next) {
  const schema = Joi.object({
    name: Joi.string().default("").regex(/^[A-Za-z]+(?: [A-Za-z]+)*$/),
    gender: Joi.string().valid('male', 'female'),
    email: Joi.string().email(),
    dob: Joi.date().iso(),
    phone: Joi.string(),
    address: Joi.string(),
    profile_img: Joi.binary()
  });
  validateRequest(req, res, next, schema);
}

function createWishlistSchema(req, res, next) {
  const schema = Joi.object({
    userId: Joi.number().integer().required(),
    productId: Joi.number().integer().required(),
  });
  validateRequest(req, res, next, schema);
}

function updateOrderStatusSchema(req, res, next) {
  const schema = Joi.object({
    order_status: Joi.string()
      .valid("Pending", "Approved", "Shipped", "Delivered", "Failed")
      .required(),
  });
  validateRequest(req, res, next, schema);
}

function createRequestQuotationSchema(req, res, next) {
  const schema = Joi.object({
    userId: Joi.number().integer(),
    cars: Joi.string().default(""),
    brand: Joi.string().default(""),
    model: Joi.string().default(""),
    partName: Joi.string().default(""),
    partModel: Joi.string().default(""),
    partNumber: Joi.number().integer(),
    partDescription: Joi.string().default(""),
    name: Joi.string().default(""),
    countryCode: Joi.string().default("+256"),
    phone: Joi.string().default(""),
    email: Joi.string().email().default(""),
    deliveryLocation: Joi.string().default(""),
  });
  validateRequest(req, res, next, schema);
}

function updateQuotationStatusSchema(req, res, next) {
  const schema = Joi.object({
    quotationStatus: Joi.string()
      .valid("Pending", "Approved", "In-Progress", "Ready", "Rejected")
      .required(),
  });
  validateRequest(req, res, next, schema);
}

function createRequestServiceSchema(req, res, next) {
  const schema = Joi.object({
    userId: Joi.number().integer(),
    serviceRequest: Joi.string().default(""),
    serviceType: Joi.string().default(""),
    description: Joi.string().default(""),
    userName: Joi.string().default(""),
    countryCode: Joi.string().default(""),
    phone: Joi.number().integer(),
    email: Joi.string().email().default(""),
    location: Joi.string().default(""),
    fromDate: Joi.date().iso(),
    toDate: Joi.date().iso(),
    fromTime: Joi.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/),
    toTime: Joi.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/),
  });
  validateRequest(req, res, next, schema);
}

function updateServiceStatusSchema(req, res, next) {
  const schema = Joi.object({
    serviceStatus: Joi.string()
      .valid("Pending", "Approved", "In-Progress", "Completed", "Rejected")
      .required(),
  });
  validateRequest(req, res, next, schema);
}

function updatePaymentStatusSchema(req, res, next) {
  const schema = Joi.object({
    payment_status: Joi.string()
      .valid("Pending", "Success", "Failed")
      .required(),
  });
  validateRequest(req, res, next, schema);
}

function createBlogSchema(req, res, next) {
  const schema = Joi.object({
    blog_img: Joi.binary(),
    title: Joi.string().regex(/^[A-Za-z]+(?: [A-Za-z]+)*$/).required(),
    description: Joi.string().regex(/^[A-Za-z]+(?: [A-Za-z]+)*$/).required()
  });
  validateRequest(req, res, next, schema);
}
function createProfileSchema(req, res, next) {
  const schema = Joi.object({
    firstName: Joi.string().min(3).max(10).required(),
    lastName: Joi.string().min(3).max(10).required(),
    phone: Joi.string().required(),
    email: Joi.string().email().required(),
    businessName: Joi.string().required(),
    password: Joi.string().regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,16}$/).required(),
    profileImg: Joi.binary(),
    productsSold: Joi.number().integer(),
    pis: Joi.number().integer(),
    ps: Joi.number().integer(),
    shopAddress: Joi.string(),
    status: Joi.boolean(),
    token: Joi.string()
  });
  validateRequest(req, res, next, schema);
}

function updateProfileSchema(req, res, next) {
  const schema = Joi.object({
    firstName: Joi.string().min(3).max(10),
    lastName: Joi.string().min(3).max(10),
    phone: Joi.string(),
    email: Joi.string().email(),
    businessName: Joi.string(),
    password: Joi.string().regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,16}$/),
    profileImg: Joi.binary(),
    productsSold: Joi.number().integer(),
    pis: Joi.number().integer(),
    ps: Joi.number().integer(),
    shopAddress: Joi.string(),
    status: Joi.boolean(),
    token: Joi.string()
  });
  validateRequest(req, res, next, schema);
}

function deactivateProfileAccountSchema(req, res, next) {
  const schema = Joi.object({
    status: Joi.boolean()
  });
  validateRequest(req, res, next, schema);
}

function createRatingReviewSchema(req, res, next) {
  const schema = Joi.object({
    product_img: Joi.binary(),
    name: Joi.string().regex(/^[A-Za-z]+(?: [A-Za-z]+)*$/).required(),
    rating: Joi.number().max(5).precision(1).required(),
    review: Joi.string().regex(/^[A-Za-z]+(?: [A-Za-z]+)*$/)
  });
  validateRequest(req, res, next, schema);
}

function addCustomerCar(req,res,next){
  const schema = Joi.object({
    userId: Joi.number().integer().required(),
    carImg: Joi.binary(),
    title: Joi.string().required(),
    brand: Joi.string().required(),
    model:Joi.string().required(),
    yom: Joi.string(),
    plateNumber:Joi.string(),
    selectedCar:Joi.string()
  });
  validateRequest(req, res, next, schema);
}

function updateCustomerCar(req,res,next){
  const schema = Joi.object({
    userId: Joi.number().integer(),
    carImg: Joi.binary(),
    title: Joi.string(),
    brand: Joi.string(),
    model:Joi.string(),
    yom: Joi.string(),
    plateNumber:Joi.string(),
    selectedCar:Joi.string()
  });
  validateRequest(req, res, next, schema);
}

function updateSelectedCustomerCar(req,res,next){
  const schema = Joi.object({
    selectedCar:Joi.string().required()
  });
  validateRequest(req, res, next, schema);
}

function changePasswordSchema(req, res, next) {
  const schema = Joi.object({
    newPassword: Joi.string()
      .regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,16}$/)
      .required(),
  });
  validateRequest(req, res, next, schema);
}
function updatePasswordSchema(req, res, next) {
  const schema = Joi.object({
    newPassword: Joi.string()
      .regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,16}$/)
      .required(),
  });
  validateRequest(req, res, next, schema);
}

function createMerchantOrderSchema(req, res, next) {
  const schema = Joi.object({
    order_id: Joi.string().required(),
    product_name: Joi.string().required(),
    customer_name: Joi.string().required(),
    category: Joi.string().required(),
    qty: Joi.number().integer().required(),
    car_yom: Joi.number().integer().required(),
    order_condition: Joi.string().required(),
    product_img: Joi.string(),
    product_id: Joi.string().required(),
    merchant_id: Joi.string().required(),
    order_date: Joi.string(),
    order_amount: Joi.string(),
    order_status: Joi.string().valid("Pending", "Approved", "Shipped", "Delivered", "Failed"),
    order_comment: Joi.string()
  });
  validateRequest(req, res, next, schema);
}

function updateMerchantOrderStatusSchema(req, res, next) {
  const schema = Joi.object({
    order_status: Joi.string().valid("Pending", "Approved", "Shipped", "Delivered", "Failed").required(),
    order_comment: Joi.string()
  });
  validateRequest(req, res, next, schema);
}

function requestResetPassword(req, res, next) {
  const schema = Joi.object({
    email: Joi.string().email().required()
  });
  validateRequest(req, res, next, schema);
}

function merchantLogin(req, res, next) {
  const schema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required()
  });
  validateRequest(req, res, next, schema);
}
