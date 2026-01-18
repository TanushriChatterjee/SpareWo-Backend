const db = require('../../../../config/database');
const { Op } = require('sequelize');

async function getUserTransactionDetails(userId) {
    try {
        const transactions = await db.customer_order.findAll({
            where: { userId },
            attributes: ['id', 'productId', 'quantity', 'totalAmount', 'payment_status', 'payment_date'],
        });

        if (!transactions || transactions.length === 0) {
            return { status: 404, msg: 'No transactions found for the user', data: [] };
        }

        const transactionsWithProductDetails = await Promise.all(transactions.map(async transaction => {
            const product = await db.product.findByPk(transaction.productId);
            if (!product) {
                await transaction.destroy();
            }

            const transactionDetail = {
                id: transaction.id,
                productId: transaction.productId,
                quantity: transaction.quantity,
                totalAmount: transaction.totalAmount,
                payment_date: transaction.payment_date,
                payment_status: transaction.payment_status,
                productImg: product.product_img,
                productName: product.title,
                sellingPrice: product.selling_price,
                category: product.categories
            };

            const defaultValues = getDefaultTransactionValues();
            Object.keys(transactionDetail).forEach(key => {
                if (transactionDetail[key] === null) {
                    transactionDetail[key] = defaultValues[key];
                }
            });

            return transactionDetail;
        }));

        return { status: 200, msg: 'Transactions found', baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: transactionsWithProductDetails };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

async function filterTransactions(userId, filters) {
    try {
        const { categories, startDate, endDate, paymentStatus } = filters;
        const whereClause = {};
        if (paymentStatus) {
            whereClause.payment_status = { [Op.eq]: paymentStatus };
        }
        if (startDate && endDate) {
            whereClause.payment_date = { [Op.between]: [startDate, endDate] };
        }
        if (categories) {
            const products = await db.product.findAll({ where: { categories: categories } });
            const productIds = products.map(product => product.id);
            whereClause.productId = { [Op.in]: productIds };
        }
        const transactions = await db.customer_order.findAll({
            where: { userId, ...whereClause },
            attributes: ['id', 'productId', 'quantity', 'totalAmount', 'payment_status', 'payment_date'],
        });

        if (!transactions || transactions.length === 0) {
            return { status: 404, msg: `No transactions found for the user`, data: [] };
        }

        const transactionsWithProductDetails = await Promise.all(transactions.map(async transaction => {
            const product = await db.product.findByPk(transaction.productId);
            if (!product) {
                await transaction.destroy();
            }

            const transactionDetail = {
                id: transaction.id,
                productId: transaction.productId,
                quantity: transaction.quantity,
                totalAmount: transaction.totalAmount,
                payment_date: transaction.payment_date,
                payment_status: transaction.payment_status,
                productImg: product.product_img,
                productName: product.title,
                sellingPrice: product.selling_price,
                category: product.categories
            };

            const defaultValues = getDefaultTransactionValues();
            Object.keys(transactionDetail).forEach(key => {
                if (transactionDetail[key] === null) {
                    transactionDetail[key] = defaultValues[key];
                }
            });

            return transactionDetail;
        }));
        return { status: 200, msg: `Transactions found`, baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: transactionsWithProductDetails };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

async function transactionStatusUpdate(transactionId, data) {
    try {
        const transaction = await db.customer_order.findByPk(transactionId);
        if (!transaction) {
            return { status: 404, msg: `Transaction not found` };
        }
        await db.customer_order.update(
            {
                payment_status: data.payment_status,
            },
            {
                where: { id: transactionId },
            }
        );
        return { status: 200, msg: "status updated" };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function searchTransactions(userId, query) {
    try {
        const { searchTerm } = query;

        const products = await db.product.findAll({
            where: {
                [Op.or]: [
                    { title: { [Op.like]: `%${searchTerm}%` } },
                    { categories: { [Op.like]: `%${searchTerm}%` } }
                ]
            },
            attributes: ['id']
        });

        const productIds = products.map(product => product.id);

        const whereClause = {
            productId: { [Op.in]: productIds }
        };

        const transactions = await db.customer_order.findAll({
            where: { userId, ...whereClause },
            attributes: ['id', 'productId', 'quantity', 'totalAmount', 'payment_status', 'payment_date']
        });

        if (!transactions || transactions.length === 0) {
            return { status: 404, msg: `No transactions found for the user`, data: [] };
        }

        const transactionsWithProductDetails = await Promise.all(transactions.map(async transaction => {
            const product = await db.product.findByPk(transaction.productId);
            if (!product) {
                await transaction.destroy();
            }
            const transactionDetail = {
                id: transaction.id,
                productId: transaction.productId,
                quantity: transaction.quantity,
                totalAmount: transaction.totalAmount,
                payment_date: transaction.payment_date,
                payment_status: transaction.payment_status,
                productImg: product.product_img,
                productName: product.title,
                sellingPrice: product.selling_price,
                category: product.categories
            };

            const defaultValues = getDefaultTransactionValues();
            Object.keys(transactionDetail).forEach(key => {
                if (transactionDetail[key] === null) {
                    transactionDetail[key] = defaultValues[key];
                }
            });

            return transactionDetail;
        }));

        return { status: 200, msg: `Transactions found`, baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: transactionsWithProductDetails };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

function getDefaultTransactionValues() {
    return {
        id: 0,
        productId: 0,
        quantity: 0,
        totalAmount: 0,
        payment_date: new Date().toISOString().split('T')[0],
        payment_status: "",
        productImg: "",
        productName: "",
        sellingPrice: 0,
        category: ""
    };
}

module.exports = { getUserTransactionDetails, filterTransactions, transactionStatusUpdate, searchTransactions };