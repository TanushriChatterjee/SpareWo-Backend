const db = require("../../../../config/database");
const { Op } = require("sequelize")

async function getProductsByCategory(productId) {
    try {
        const product = await db.product.findByPk(productId);

        if (!product) {
            return { status: 404, msg: 'Product not found', data: [] };
        }
        const category = product.categories;

        const products = await db.product.findAll({
            where: { categories: category },
            attributes: ['id', 'title', 'categories', 'product_img', 'selling_price'],
            order: [['createdAt', 'DESC']],
            limit: 10
        });

        const defaultProductValues = getDefaultProductValues();
        products.forEach(product => {
            Object.keys(product.dataValues).forEach(key => {
                if (product[key] === null) {
                    product[key] = defaultProductValues[key];
                }
            });
        });

        return { status: 200, msg: "Fetched Products Successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: products };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

async function getUserRelatedProducts(productId, userId) {
    try {
        const user = await db.user.findByPk(userId);
        if (!user) {
            return { status: 404, msg: 'User not found', data: [] };
        }
        const usersWhoBought = await db.customer_order.findAll({
            where: {
                productId: productId,
                userId: { [Op.ne]: userId }
            },
            attributes: ['userId']
        });

        const userIds = usersWhoBought.map(order => order.userId);

        const relatedOrders = await db.customer_order.findAll({
            where: {
                userId: userIds,
                productId: { [Op.ne]: productId }
            },
            attributes: ['productId']
        });

        let relatedProductIds = relatedOrders.map(order => order.productId);

        const relatedProducts = await db.product.findAll({
            where: { id: relatedProductIds },
            attributes: [['id', 'productId'], 'title', 'product_img', 'selling_price'],
            order: [['createdAt', 'DESC']],
            limit: 10
        });

        const defaultProductValues = getDefaultProductValues();
        relatedProducts.forEach(product => {
            Object.keys(product.dataValues).forEach(key => {
                if (product[key] === null) {
                    product[key] = defaultProductValues[key];
                }
            });
        });

        if (relatedProducts.length === 0) {
            return { status: 404, msg: 'No related products found', data: [] };
        }

        return {
            status: 200,
            msg: "Fetched Related Products Successfully",
            baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/",
            data: relatedProducts
        };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

async function getRelatedProductsByMerchantId(productId) {
    try {
        const currentProduct = await db.product.findByPk(productId);

        if (!currentProduct) {
            return { status: 404, msg: 'Product not found', data: [] };
        }

        const relatedProducts = await db.product.findAll({
            where: {
                merchant_id: currentProduct.merchant_id,
                id: { [Op.ne]: productId }
            },
            attributes: ['id', 'title', 'categories', 'product_img', 'selling_price'],
            order: [['createdAt', 'DESC']],
            limit: 10
        });

        const defaultProductValues = getDefaultProductValues();
        relatedProducts.forEach(product => {
            Object.keys(product.dataValues).forEach(key => {
                if (product[key] === null) {
                    product[key] = defaultProductValues[key];
                }
            });
        });

        if (relatedProducts.length === 0) {
            return { status: 404, msg: 'No related products found', data: [] };
        }

        return {
            status: 200,
            msg: "Fetched Related Products Successfully",
            baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/",
            data: relatedProducts
        };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

function getDefaultProductValues() {
    return {
        title: "",
        categories: "",
        product_img: "",
        selling_price: 0
    };
}

module.exports = { getProductsByCategory, getUserRelatedProducts, getRelatedProductsByMerchantId };