const filterProductsService = require("../../../service/customer/filterProduct/sortProductService");

async function filterProducts(req, res) {
    try {
        const { sortBy } = req.query;

        const products = await filterProductsService.filterProducts(sortBy);

        res.status(products.status).json(products);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function getAllProducts(req, res) {
    try {
        const filters = req.query;

        const products = await filterProductsService.getAllProducts(filters);

        res.status(products.status).json(products);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}


module.exports = { filterProducts, getAllProducts };