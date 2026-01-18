const db = require('../../../../config/database');
const { Op } = require("sequelize");

async function getAllCategories(page = 1, pageSize = 10) {
    try {
        const offset = (page - 1) * pageSize;

        const categories = await db.category.findAll({
            limit: parseInt(pageSize),
            offset,
            attributes: ['id', 'category', 'categoryimg']
        });

        if (!categories) {
            return { status: 404, msg: "Categories not found", data: null }
        }

        return { status: 200, msg: "Fetched Categories Successfully", data: categories };
    } catch (error) {
        return { status: 500, msg: error.message, data: null };
    }
}

async function searchProduct(query) {
    try {
        const products = await db.product.findAll({
            where: {
                [Op.or]: [
                    { title: { [Op.like]: `%${query}%` } },
                    { brand: { [Op.like]: `%${query}%` } },
                    { categories: { [Op.like]: `%${query}%` } },
                ],
            },
            attributes: ['id', 'title', 'brand', 'model', 'categories', 'in_stock', 'yom', 'product_condition', 'product_img', 'selling_price', 'product_description', 'additional_img', 'isPublished', 'item_sold', 'part_number']
        });

        if (products.length === 0) {
            return { status: 404, message: 'Product not found', data: null };
        }

        const defaultValues = getDefaultProductValues();
        products.forEach(product => {
            Object.keys(product.dataValues).forEach(key => {
                if (product[key] === null) {
                    product[key] = defaultValues[key];
                }
            });
        });

        return { status: 200, message: 'Products found', data: products };
    } catch (error) {
        return { status: 500, message: error.message, data: null };
    }
}

function getDefaultProductValues() {
    return {
        title: "",
        brand: "",
        model: [],
        categories: "",
        in_stock: 0,
        yom: [],
        product_condition: "",
        product_img: "",
        selling_price: "",
        product_description: "",
        additional_img: [],
        isPublished: "",
        item_sold: 0,
        part_number: "",
        part_name: ""
    };
}

module.exports = {
    getAllCategories,
    searchProduct
};
