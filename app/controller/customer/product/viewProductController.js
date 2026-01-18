const viewProductService = require("../../../service/customer/product/viewProductService");
const recentlyViewedProdService = require("../../../service/customer/user/recentlyViewedProd/recentlyViewedProdService");
const recentlySearchedProductService = require("../../../service/customer/user/recentlySearchedProd/recentlySearchedProdService");
const db = require('../../../../config/database');

async function getAllProducts(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const pageSize = parseInt(req.query.pageSize) || 10;

        const products = await viewProductService.getAllProducts(page, pageSize);

        res.status(products.status).json(products);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function filterProducts(req, res) {
    try {
        const { category } = req.query;
        const { sortByPrice } = req.query;

        const products = await viewProductService.filterProducts(category, sortByPrice);

        res.status(products.status).json(products);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function searchCatalogProduct(req, res) {
    try {
        const { searchTerm, categoryFilter, priceFilter } = req.query;
        const { userId } = req.params;

        const user = await db.user.findByPk(userId);
        if (!user) {
            return res.status(404).json({ status: 404, msg: 'User not found' });
        }

        let products;

        if (categoryFilter || priceFilter) {
            products = await viewProductService.searchCatalogProduct(searchTerm, categoryFilter, priceFilter);
        } else {
            products = await viewProductService.searchCatalogProduct(searchTerm);
        }

        if (products.status === 200) {
            const productsInfo = products.data.map(product => ({
                id: product.id,
            }));

            await recentlySearchedProductService.recordSearchedProduct(userId, productsInfo);

            res.status(200).json(products);
        } else if (products.status === 404) {
            res.status(404).json({ status: 404, msg: products.message, data: null });
        } else {
            res.status(500).json({ status: 404, msg: products.message, data: null });
        }
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}


async function getProductById(req, res) {
    try {
        const { productId, userId } = req.params;

        const product = await viewProductService.getProductById(productId, userId);


        await recentlyViewedProdService.recordProductView(userId, productId);

        res.status(product.status).json(product);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = { getAllProducts, filterProducts, searchCatalogProduct, getProductById };