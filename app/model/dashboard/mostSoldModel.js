const { QueryTypes } = require('sequelize');
const db = require('../../../config/database');
module.exports = {
    mostSold
}


async function mostSold(merchant_id) {
    try {
        const mostSold = await db.sequelize.query(
            'SELECT title, in_stock, item_sold FROM products WHERE merchant_id = :merchantId ORDER BY item_sold DESC',
            {
                type: QueryTypes.SELECT,
                replacements: { merchantId: merchant_id }
            }
        );

        const result = mostSold.map(product => ({
            title: product.title,
            percentageOfSale: ((product.item_sold / (product.in_stock + product.item_sold)) * 100).toFixed(0) 
        }));

        return result;
    } catch (error) {
        throw error;
    }
}

