const db = require('../../../../config/database');
const { Op } = require('sequelize')

async function filterProducts(sortBy) {
    try {
        let orderCriteria = [];

        switch (sortBy) {
            case 'relevant':
                orderCriteria = [['item_sold', 'DESC']];
                break;
            case 'newest':
                orderCriteria = [['createdAt', 'DESC']];
                break;
            case 'lowest':
                orderCriteria = [['selling_price', 'ASC']];
                break;
            case 'highest':
                orderCriteria = [['selling_price', 'DESC']];
                break;
            default:
                return { status: 400, msg: "Please enter the correct filter out of [relevant, newest, lowest, highest]", data: null }
        }

        const products = await db.product.findAll({
            attributes: ['id', 'product_img', 'title', 'selling_price'],
            order: orderCriteria,
        });

        const defaultValues = getDefaultProductValues();
        products.forEach(product => {
            Object.keys(product.dataValues).forEach(key => {
                if (product[key] === null) {
                    product[key] = defaultValues[key];
                }
            });
        });

        return { status: 200, msg: "Fetched Products Successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: products };
    } catch (error) {
        return { status: 500, msg: error.message, data: null };
    }
}

async function getAllProducts(filters) {
    try {
        const { categories, brand, model, startyom, endyom, minPrice, maxPrice } = filters;

        const whereCondition = {};

        if (categories) {
            whereCondition.categories = { [Op.like]: `%${categories}%` };
        }

        if (brand) {
            whereCondition.brand = { [Op.like]: `%${brand}%` };
        }

        if (model) {
            whereCondition.model = {
                [Op.and]: [
                    { model: { [Op.like]: `%${model}%` } },
                ],
            };
        }

        if (startyom && endyom) {
            whereCondition.yom = { [Op.between]: [startyom, endyom] };
        }

        if (minPrice && maxPrice) {
            whereCondition.selling_price = {
                [Op.between]: [minPrice, maxPrice],
            };
        }

        const products = await db.product.findAll({
            where: whereCondition,
            attributes: ['id', 'product_img', 'title', 'selling_price'],
        });

        if (products.length === 0) {
            return { status: 404, msg: "No products found matching the filters", data: null };
        }

        const defaultValues = getDefaultProductValues();
        products.forEach(product => {
            Object.keys(product.dataValues).forEach(key => {
                if (product[key] === null) {
                    product[key] = defaultValues[key];
                }
            });
        });

        return { status: 200, msg: "Fetched Products Successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: products };
    } catch (error) {
        return { status: 500, msg: error.message, data: null };
    }
}

function getDefaultProductValues() {
    return {
        title: "",
        product_img: "",
        selling_price: "",
    };
}

module.exports = { filterProducts, getAllProducts };