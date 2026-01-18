 
const db = require("../../../config/database");

const { QueryTypes } = require("sequelize");

module.exports = {
  createOrder,
  showOrder,
  showAllOrder,
  thisMonthOrdersByMerchant,
  showAllOrderByMerchant,
  orderStatusUpdate,
};

async function createOrder(orderData) {
  try {
    const order = await db.orders.create(orderData);
    const product = await db.sequelize.query(
      "UPDATE products SET in_stock = in_stock - :qty , item_sold = item_sold + :qty WHERE id = :recordId",
      {
        replacements: {
          qty: parseInt(order.qty, 10),
          recordId: order.product_id,
        },
        type: QueryTypes.UPDATE,
      }
    );

    return order;
  } catch (error) {
    throw new Error(`Error creating product: ${error.message}`);
  }
}
async function showOrder(orderid) {
  try {
    const order = await db.orders.findByPk(orderid);
    const modifiedResponse = order.map((item) => ({
      baseImgUrl:"https://staging.sparewo.ikshudigital.com/uploads/",
      ...item,
    }));
    return modifiedResponse;
  } catch (error) {
    throw new Error(`Error creating product: ${error.message}`);
  }
}
async function showAllOrder() {
  try {
    const order = await db.orders.findAll();
    const modifiedResponse = order.map((item) => ({
      baseImgUrl:"https://staging.sparewo.ikshudigital.com/uploads/",
      ...item.dataValues,
    }));
    return modifiedResponse;
  } catch (error) {
    throw new Error(`Error creating product: ${error.message}`);
  }
}

async function thisMonthOrdersByMerchant(currentDate, merchantId) {
  try {
    const todayOrder = await db.sequelize.query(
      "SELECT * FROM orders WHERE DATE_FORMAT(order_date, '%Y-%m') = DATE_FORMAT(:currentDate, '%Y-%m') and merchant_id = :merchantId",
      { replacements: { currentDate, merchantId }, type: QueryTypes.SELECT }
    );

    return todayOrder;
  } catch (error) {
    throw new Error(`Error fetching orders: ${error.message}`);
  }
}

async function showAllOrderByMerchant(merchantId) {
  try {
    const todayOrder = await db.orders.findAll({
      where: { merchant_id: merchantId },
      attributes: [
        "order_id",
        "id",
        "product_name",
        "customer_name",
        "category",
        "qty",
        "car_yom",
        "order_condition",
        "product_img",
        "createdAt",
        "updatedAt",
        "product_id",
        "order_date",
        "order_amount",
      ],
    });
    // const todayOrder = await db.sequelize.query(
    //   "SELECT * FROM orders WHERE merchant_id = :merchantId",
    //   { replacements: { merchantId }, type: QueryTypes.SELECT }
    // );
    const modifiedResponse = todayOrder.map((item) => ({
      baseImgUrl:"https://staging.sparewo.ikshudigital.com/uploads/",
      ...item.dataValues,
      createdAtStatus: formatDateDifference(item.dataValues.createdAt),
    }));

    return modifiedResponse;
  } catch (error) {
    throw new Error(`Error fetching orders: ${error.message}`);
  }
}

async function orderStatusUpdate(orderId, data) {
  try {
    const order = await db.orders.findByPk(orderId);
    if (!order) {
      return { status: 404, msg: `Order not found` };
    }
    await db.orders.update(
      {
        order_status: data.order_status,
        order_comment: data.order_comment ? data.order_comment : "",
      },
      {
        where: { id: orderId },
      }
    );
    return { status: 200, msg: "status updated" };
  } catch (error) {
    return { status: 500, msg: `Error updating order` };
  }
}

function formatDateDifference(createdAt) {
  const now = new Date();
  const createdDate = new Date(createdAt);
  const diffInDays = Math.floor((now - createdDate) / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) {
    return "today";
  } else if (diffInDays === 1) {
    return "one day ago";
  } else if (diffInDays === 2) {
    return "two days ago";
  } else {
    return `${diffInDays} days ago`;
  }
}