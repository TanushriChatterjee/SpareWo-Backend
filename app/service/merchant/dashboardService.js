const db = require("../../../config/database");
const { Op } = require("sequelize");

module.exports = {
  getNewlyAddedProductById,
  getNotificationById,
  getFeaturedMessageById,
};

async function getNewlyAddedProductById(id) {
  try {
    const products = await db.product.findAll({
      attributes: ["title", ["categories", "type"], "selling_price","product_img", ['id','product_id']],
      where: {
        merchant_id: id,
      },
      order: [["createdAt", "DESC"]],
      raw: true,
    });
    return { status: 200, baseImgUrl:"https://staging.sparewo.ikshudigital.com/uploads/", data: products };
  } catch (error) {
    throw new Error(`Error fetching product: ${error.message}`);
  }
}

async function getNotificationById(id) {
  try {
    const order = await db.orders.findAll({
      attributes: ["product_name", "category", "order_date", "order_status"],
      where: { merchant_id: id },
    });
    if (order.length > 0) {
      order.forEach((od) => {
        od.order_status = getOrderStatusAdminMessage(od.order_status);
      });
      return { status: 200, data: order };
    } else return { status: 404, msg: "Not found" };
  } catch (error) {
    return { status: 500, error: error.message };
  }
}

async function getFeaturedMessageById(id) {
  try {
    const services = await db.services.findAll({
      attributes: ["attendentName", "attendentTelNumber", "serviceStatus"],
      where: {
        merchantID: id,
        // serviceStatus: {
        //   [Op.not]: "Pending",
        // },
      },
    });
    if (services.length > 0) {
      services.forEach((service) => {
        service.serviceStatus = getStatusAdminMessage(service.serviceStatus);
      });
      return {
        status: 200,
        data: services,
      };
    } else return { status: 404, msg: "Not found" };
  } catch (error) {
    return { status: 500, error: error.message };
  }
}

function getStatusMessage(status) {
  switch (status) {
    case "Pending":
      return "Your service request is pending approval.";
    case "Approved":
      return "Your service request has been approved.";
    case "In-Progress":
      return "A service attendant has been sent to help.";
    case "Completed":
      return "Your service request has been completed.";
    case "Rejected":
      return "Sorry, your service request has been rejected.";
    default:
      return "Invalid status.";
  }
}

function getOrderStatusMessage(status) {
  switch (status) {
    case "Pending":
      return "Your order is pending approval.";
    case "Approved":
      return "Your order has been approved.";
    case "Shipped":
      return "Your order has been shipped.";
    case "Delivered":
      return "Your order has been delivered.";
    case "Failed":
      return "Sorry, your order has failed.";
    default:
      return "Invalid status.";
  }
}

function getOrderStatusAdminMessage(status) {
  switch (status) {
    case "Pending":
      return "New order pending approval.";
    case "Approved":
      return "Order approved and ready for shipping.";
    case "Shipped":
      return "Order has been shipped to the customer.";
    case "Delivered":
      return "Order successfully delivered to the customer.";
    case "Failed":
      return "Failed to process the order. Admin intervention required.";
    default:
      return "Invalid status.";
  }
}

function getStatusAdminMessage(status) {
  switch (status) {
    case "Pending":
      return "Service request is pending approval.";
    case "Approved":
      return "Service request has been approved.";
    case "In-Progress":
      return "A service attendant has been dispatched to help.";
    case "Completed":
      return "Service request has been successfully completed.";
    case "Rejected":
      return "Service request has been rejected.";
    default:
      return "Invalid status.";
  }
}
