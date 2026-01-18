const db = require("../../../config/database");
const path = require("path");
const fs = require("fs/promises");
const { QueryTypes, Op } = require("sequelize");
module.exports = {
  addProduct,
  updateProduct,
  deleteProduct,
  showProduct,
  showProductById,
  searchProductsByTitle,
  showProductByPID,
};

async function addProduct(productData) {
  try {
    const product = await db.product.create(productData);
    const modifiedResponse = {
      ...product.dataValues,
      // additional_img: !Array.isArray(JSON.parse(product.dataValues.additional_img)) && JSON.parse(product.dataValues.additional_img) !== null ? [JSON.parse(product.dataValues.additional_img)] : JSON.parse(product.dataValues.additional_img),
      // // model: !Array.isArray(JSON.parse(product.dataValues.model)) ? [JSON.parse(product.dataValues.model)] : JSON.parse(product.dataValues.model),
      // yom: !Array.isArray(JSON.parse(product.dataValues.yom)) ? [JSON.parse(product.dataValues.yom)] : JSON.parse(product.dataValues.yom),
    };
    return product;
  } catch (error) {
    throw new Error(`Error creating product: ${error.message}`);
  }
}

async function updateProduct(productId, updatedData) {
  try {
    const product = await db.product.findByPk(productId);

    if (!product) {
      throw new Error("Product not found");
    }
    Object.assign(product, updatedData);
    await product.save();
    return product;
  } catch (error) {
    throw `Error updating product: ${error.message}`;
  }
}
async function deleteProduct(productId) {
  try {
    const product = await db.product.findByPk(productId);

    await db.sequelize.query(
      `DELETE FROM products WHERE id = '${productId}'`,
      { type: QueryTypes.DELETE }
    );
    const uploadsDirectory = path.join(__dirname, '..', '..', '..', 'uploads');
    const imagePath = path.join(uploadsDirectory, product.product_img);
    await fs.unlink(imagePath);

    return { message: "Product deleted successfully" };
  } catch (error) {
    throw new Error(`Error deleting product: ${error.message}`);
  }
}

async function showProductById(merchantId, res) {
  try {
    const product = await db.sequelize.query(
      `SELECT * FROM products WHERE merchant_id = '${merchantId}'`,
      { type: QueryTypes.SELECT }
    );

    if (!product) {
      throw new Error("Product not found");
    }
    // return product;

    const modifiedResponse = product.map((item) => ({
      baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/",
      ...item,
      // yom: !Array.isArray(JSON.parse(item.yom)) ? [JSON.parse(item.yom)] : JSON.parse(item.yom),
      // model: !Array.isArray(item.model) ? JSON.parse(item.model) :item.model,
      // additional_img: !Array.isArray(JSON.parse(item.additional_img)) ? [JSON.parse(item.additional_img)] : JSON.parse(item.additional_img),
      createdAtStatus: formatDateDifference(item.createdAt),
    }));

    return modifiedResponse;
  } catch (error) {
    throw new Error(`Error fetching product: ${error.message}`);
  }
}
async function showProduct() {
  try {
    const products = await db.product.findAll();
    const modifiedResponse = products.map((item) => ({
      baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/",
      ...item.dataValues,
      // yom: !Array.isArray(JSON.parse(item.dataValues.yom)) ? [JSON.parse(item.dataValues.yom)] : JSON.parse(item.dataValues.yom),
      // model: !Array.isArray(item.model) ? JSON.parse(item.model) :item.model,
      // additional_img: !Array.isArray(JSON.parse(item.dataValues.additional_img)) ? [JSON.parse(item.dataValues.additional_img)] : JSON.parse(item.dataValues.additional_img),
      createdAtStatus: formatDateDifference(item.dataValues.createdAt),
    }));

    return modifiedResponse;
  } catch (error) {
    throw new Error(`Error fetching products: ${error.message}`);
  }
}

async function searchProductsByTitle(title) {
  try {
    const results = await db.product.findAll({
      where: {
        title: {
          [Op.like]: `%${title}%`,
        },
      },
    });

    const modifiedResponse = results.map((item) => ({
      baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/",
      ...item.dataValues,
      // yom: !Array.isArray(JSON.parse(item.dataValues.yom)) ? [JSON.parse(item.dataValues.yom)] : JSON.parse(item.dataValues.yom),
      // model: !Array.isArray(item.model) ? JSON.parse(item.model) :item.model,
      // additional_img: !Array.isArray(JSON.parse(item.dataValues.additional_img)) ? [JSON.parse(item.dataValues.additional_img)] : JSON.parse(item.dataValues.additional_img),
      createdAtStatus: formatDateDifference(item.dataValues.createdAt),
    }));
    return modifiedResponse;
  } catch (error) {
    throw error;
  }
}

async function showProductByPID(pID) {
  try {
    const product = await db.product.findByPk(pID);
    if (!product) {
      return { msg: "Product not found" };
    }
    const modifiedResponse = {
      baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/",
      ...product.dataValues,
      //   additional_img: !Array.isArray(JSON.parse(product.dataValues.additional_img)) && JSON.parse(product.dataValues.additional_img) !== null ? [JSON.parse(product.dataValues.additional_img)] : JSON.parse(product.dataValues.additional_img),
      //   model: !Array.isArray(product.dataValues.model) ? JSON.parse(product.dataValues.model) :product.dataValues.model,
      //   yom: !Array.isArray(JSON.parse(product.dataValues.yom)) ? [JSON.parse(product.dataValues.yom)] : JSON.parse(product.dataValues.yom),
    };

    return modifiedResponse;
  } catch (error) {
    throw new Error(`Error fetching product: ${error.message}`);
  }
}

function convertJsonArrayStringToArray(jsonArrayString) {
  const array = JSON.parse(jsonArrayString);
  return Array.isArray(array) ? array.join(", ") : jsonArrayString;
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
