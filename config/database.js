const { Sequelize } = require("sequelize");
const { dbName, dbConfig } = require("../config.json");

module.exports = db = {};
initialize();

async function initialize() {
  const dialect = "mysql";
  const host = dbConfig.server;
  const { username, password } = dbConfig.authentication.options;

  // connect to db
  const sequelize = new Sequelize(dbName, username, password, {
    host,
    dialect,
  });
  await sequelize.authenticate();
  console.log("Connection has been established successfully.");

  db.sequelize = sequelize;

  // db.user = require('../app/modelNew/merchant/merchant.model')(sequelize);
  db.product = require("../app/model/merchant/product.model")(sequelize);
  db.orders = require("../app/model/merchant/orders.model")(sequelize);
  db.profile = require("../app/model/merchantProfile/profile.model")(sequelize);
  db.services = require("../app/model/merchant/serve.model")(sequelize);
  db.resetPassword = require("../app/model/merchantProfile/resetPassword")(
    sequelize
  );
  db.category = require('../app/model/customer/categoriesModel')(sequelize);
  db.user = require('../app/model/customer/user/userModel')(sequelize);
  db.cart = require('../app/model/customer/cart/cartModel')(sequelize);
  db.wishlist = require('../app/model/customer/wishlist/wishListModel')(sequelize);
  db.customer_order = require('../app/model/customer/orders/customerOrderModel')(sequelize);
  db.recentlyViewedProduct = require('../app/model/customer/user/recentlyViewedProd/recentlyViewedProd')(sequelize);
  db.recentlySearchedProduct = require('../app/model/customer/user/recentlySearchedProd/recentlySearchedProd')(sequelize);
  db.requestquotation = require('../app/model/customer/requestQuotation/requestQuotation')(sequelize);
  db.requestservice = require('../app/model/customer/requestService/requestService')(sequelize);
  db.blog = require('../app/model/customer web/blogs/blogs')(sequelize);
  db.customer_car = require('../app/model/customer web/car/car')(sequelize);
  db.rating_review = require('../app/model/customer web/rating review/rating_review')(sequelize);
  db.conversation = require("../app/model/customer web/conversation/conversationModel")(sequelize);
  db.message = require("../app/model/customer web/message/messageModel")(sequelize);

  //   connection.connect((err) => {
  //     if (err) throw err;
  //     console.log('Connected to MySQL database');
  //   });
  //  await sequelize.sync({ alter: true});
}
