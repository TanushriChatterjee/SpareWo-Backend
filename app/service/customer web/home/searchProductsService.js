const { Op } = require('sequelize');
const db = require('../../../../config/database');

async function searchProducts({ brand, partNumber }) {
    try {
        const whereCondition = {};

        if (brand) {
            whereCondition.brand = { [Op.like]: `%${brand}%` };
        }

        if (partNumber) {
            whereCondition.part_number = { [Op.like]: `%${partNumber}%` };
        }

        const products = await db.product.findAll({ 
            where: whereCondition,
            attributes:['id', 'title', 'brand', 'model', 'categories', 'in_stock', 'yom', 'product_condition', 'product_img', 'selling_price', 'product_description', 'additional_img', 'part_number', 'part_name']
         });

        const modifiedProducts = products.map(product => ({
            ...product.dataValues,
            // additional_img: !Array.isArray(JSON.parse(product.dataValues.additional_img)) && JSON.parse(product.dataValues.additional_img) !== null ? [JSON.parse(product.dataValues.additional_img)] : JSON.parse(product.dataValues.additional_img),
            // model: !Array.isArray(product.dataValues.model) ? JSON.parse(product.dataValues.model) :product.dataValues.model,
            // yom: !Array.isArray(product.dataValues.yom) ? JSON.parse(product.dataValues.yom): product.dataValues.yom,
        }));

        const defaultValues = getDefaultProductValues();
        products.forEach(product => {
            Object.keys(product.dataValues).forEach(key => {
                if (product[key] === null) {
                    product[key] = defaultValues[key];
                }
            });
        });

        if (products.length === 0) {
            return { status: 404, msg: "No products found", data: [] };
        } else {
            return { status: 200, msg: "Products found successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: products };
        }
    } catch (error) {
        return { status: 500, msg: "Internal Server Error", data: [] };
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

module.exports = { searchProducts };
