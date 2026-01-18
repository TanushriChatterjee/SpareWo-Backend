const { QueryTypes } = require('sequelize');
const db = require('../../../config/database');
module.exports = {
    incomeExpense
}

async function incomeExpense(merchant_id){

    try {
        const income = await db.sequelize.query(`SELECT in_stock , selling_price, item_sold FROM products WHERE merchant_id = ${merchant_id} `, {
            type: QueryTypes.SELECT
        });
        return income;
    }
    catch (error) {
        throw error.message;
    }
}

