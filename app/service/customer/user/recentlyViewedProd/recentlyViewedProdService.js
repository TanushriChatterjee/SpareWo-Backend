const db = require('../../../../../config/database');


async function recordProductView(userId, productId) {
    try {
        const existingRecord = await db.recentlyViewedProduct.findOne({
            where: { userId, productId },
        });

        if (existingRecord) {
            await existingRecord.update({ createdAt: new Date() });
        } else {
            const totalRecords = await db.recentlyViewedProduct.count({ where: { userId } });

            if (totalRecords >= 10) {
                const oldestRecord = await db.recentlyViewedProduct.findOne({
                    where: { userId },
                    order: [['createdAt', 'ASC']],
                });

                if (oldestRecord) {
                    await oldestRecord.destroy();
                }
            }

            await db.recentlyViewedProduct.create({
                userId,
                productId,
                timestamp: new Date(),
            });
        }

        return { status: 201, msg: 'Product view recorded successfully' };
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function getRecentlyViewedProducts(userId) {
    try {
        const recentlyViewedProducts = await db.recentlyViewedProduct.findAll({
            where: { userId },
            order: [['createdAt', 'DESC']],
        });

        const viewedProductsDetails = await Promise.all(recentlyViewedProducts.map(async (record) => {
            const product = await db.product.findByPk(record.productId, {
                attributes: ['id', 'title', 'product_img', 'selling_price'],
            });

            if (product) {
                const defaultValues = {
                    title: "",
                    product_img: "",
                    selling_price: "",
                };

                return {
                    id: product.id,
                    title: product.title || defaultValues.title,
                    productImg: product.product_img || defaultValues.product_img,
                    sellingPrice: product.selling_price || defaultValues.selling_price,
                };
            }

            return null;
        }));

        return { status: 200, msg: "Products fetched successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: viewedProductsDetails };
    } catch (error) {
        return { status: 500, msg: error.message, data: null };
    }
}


module.exports = { recordProductView, getRecentlyViewedProducts };