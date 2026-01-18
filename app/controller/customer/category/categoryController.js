const categoryService = require('../../../service/customer/category/categoriesService');
const recentlySearchedProductService = require('../../../service/customer/user/recentlySearchedProd/recentlySearchedProdService');
const db = require('../../../../config/database');

async function getAllCategories(req, res) {
    try {
        const page = req.query.page || 1;
        const pageSize = req.query.pageSize || 10;

        const categories = await categoryService.getAllCategories(page, pageSize);

        res.status(categories.status).json(categories);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function searchProduct(req, res) {
    try {
        const { searchTerm } = req.query;
        const { userId } = req.params;

        const user = await db.user.findByPk(userId);
        if (!user) {
            return res.status(404).json({ status: 404, msg: 'User not found', data: null });
        }

        const searchResult = await categoryService.searchProduct(searchTerm);

        if (!searchResult.data) {
            return res.status(404).json({ status: 404, msg: searchResult.message });
        }
        const products = searchResult.data;

        const productsInfo = products.map(product => ({
            id: product.id,
        }));
        await recentlySearchedProductService.recordSearchedProduct(userId, productsInfo);

        res.status(searchResult.status).json({ status: searchResult.status, message: searchResult.message, data: products });
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}


module.exports = {
    getAllCategories,
    searchProduct
};
