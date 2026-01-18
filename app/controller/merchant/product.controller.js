const express = require("express");
const router = express.Router();
const upload = require("../../../config/multerConfig");
const validate = require("./../../middleware/validator");
const productService = require("../../service/merchant/product.service");

router.post(
  "/addProduct",
  upload.fields([
    { name: "product_img", maxCount: 1 },
    { name: "additional_img", maxCount: 5 },
  ]),
  validate.addProductSchema,
  addProduct
);
router.put(
  "/updateProduct/:productId",
  upload.fields([
    { name: "product_img", maxCount: 1 },
    { name: "additional_img", maxCount: 5 },
  ]),
  validate.updateProductSchema,
  updateProduct
);
router.delete("/deleteProduct/:productId", deleteProduct);
router.get("/showProduct/:productId", showProductBYId);
router.get("/showProduct", showProduct);
router.get("/filterProduct", searchProducts);
router.get("/showProductByPID/:productId", showProductByPID);

module.exports = router;

async function addProduct(req, res, next) {
  const productData = req.body;
  productData.selling_price = parseInt(productData.selling_price * 1.3);
  const productImage = req.files["product_img"]?.[0];
  const additionalImages = req.files["additional_img"];
  productData.product_img = productImage ? productImage.filename : null;
  const filenames = additionalImages
    ? additionalImages.map((file) => file.filename)
    : [];
  productData.additional_img = filenames.length > 0 ? filenames : null;
  await productService
    .addProduct(productData)
    .then((result) => {
      res.status(200).json({ status: 200, msg: "Product added successfully" });
    })
    .catch((error) => {
      res.status(500).json({ msg: error.message });
    });
}
async function updateProduct(req, res, next) {
  try {
    const productId = req.params.productId;
    const updatedData = req.body;
    const productImage = req.files["product_img"]?.[0];
    const additionalImages = req.files["additional_img"];
    if (updatedData.selling_price) {
      updatedData.selling_price = parseInt(updatedData.selling_price * 1.3);
    }
    if (typeof updatedData.additional_img == "object") {
      updatedData.additional_img = null;
    }
    if (productImage != null) {
      updatedData.product_img = productImage ? productImage.filename : null;
    }
    if (additionalImages != null) {
      const filenames = additionalImages
        ? additionalImages.map((file) => file.filename)
        : null;
      updatedData.additional_img = filenames.length > 0 ? filenames : null;
    }
    const result = await productService.updateProduct(productId, updatedData);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function deleteProduct(req, res, next) {
  try {
    const productId = req.params.productId;
    const result = await productService.deleteProduct(productId);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
async function showProductBYId(req, res, next) {
  try {
    const productId = req.params.productId;
    const product = await productService.showProductById(productId);
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
async function showProduct(req, res, next) {
  try {
    const products = await productService.showProduct();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
async function searchProducts(req, res) {
  try {
    const title = req.query.title;
    const results = await productService.searchProductsByTitle(title);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function showProductByPID(req, res) {
  try {
    const productId = req.params.productId;
    const product = await productService.showProductByPID(productId);
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

function removeEmptyValues(obj) {
  Object.keys(obj).forEach((key) => {
    if (obj[key] === "" || obj[key] === "null") {
      delete obj[key];
    }
  });
}
