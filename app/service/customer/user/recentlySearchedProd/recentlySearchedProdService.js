const db = require("../../../../../config/database");

async function recordSearchedProduct(userId, productsInfo) {
    try {
        const productIds = productsInfo.map(product => product.id);

        const latestRecords = await db.recentlySearchedProduct.findAll({
            where: { userId },
            order: [['createdAt', 'DESC']],
            limit: 10
        });

        if (latestRecords.length >= 10) {
            const recordsToRemove = latestRecords.slice(9);
            await Promise.all(recordsToRemove.map(record => record.destroy()));
        }

        await Promise.all(productIds.map(productId => {
            return db.recentlySearchedProduct.create({
                userId,
                productId,
                timestamp: new Date(),
            });
        }));

        return { status: 201, msg: 'Product search recorded successfully' };
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function getRecentlySearchedProducts(userId) {
    try {
        const result = await db.recentlySearchedProduct.findAll({
            where: { userId },
            order: [['createdAt', 'DESC']],
        });

        if (result.length > 0) {
            const productIds = result.map(product => JSON.parse(product.productId));

            const products = await Promise.all(productIds.map(async (productId) => {
                const productDetails = await db.product.findOne({
                    where: {
                        id: productId,
                    },
                    attributes: ['id', 'product_img', 'title', 'selling_price'],
                });
                return productDetails;
            }));

            const modifiedProducts = products.map(product => {
                const defaultValues = getDefaultProductValues();
                Object.keys(product.dataValues).forEach(key => {
                    if (product[key] === null) {
                        product[key] = defaultValues[key];
                    }
                });
                return product;
            });

            return { status: 200, msg: "Products fetched successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: modifiedProducts };
        } else {
            return { status: 404, msg: 'No recently searched products found', data: null };
        }
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

function getDefaultProductValues() {
    return {
        title: "",
        product_img: "",
        selling_price: "",
    };
}

module.exports = { recordSearchedProduct, getRecentlySearchedProducts };