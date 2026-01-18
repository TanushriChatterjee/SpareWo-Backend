const db = require('../../../../config/database');
const { Op } = require('sequelize');

async function getAllProducts(page, pageSize) {
    try {
        const offset = (page - 1) * pageSize;
        const products = await db.product.findAll({
            attributes: ['id', 'product_img', 'title', 'selling_price'],
            limit: parseInt(pageSize),
            offset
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

        return { status: 200, msg: "Fetched Products Successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: products };
    } catch (error) {
        return { status: 500, msg: error.message, data: null };
    }
}

async function filterProducts(category, sortByPrice) {
    try {
        let filterOptions = {};

        if (category) {
            filterOptions['categories'] = category;
        }

        let orderBy;
        if (sortByPrice === 'lowest') {
            orderBy = [['selling_price', 'ASC']];
        }

        if (sortByPrice === 'highest') {
            orderBy = [['selling_price', 'DESC']];
        }

        const products = await db.product.findAll({
            where: filterOptions,
            order: orderBy,
            attributes: ['id', 'product_img', 'title', 'selling_price'],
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

        return { status: 200, msg: "Fetched Products Successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: products };
    } catch (error) {
        return { status: 500, msg: error.message, data: null };
    }
}

async function searchCatalogProduct(query, categoryFilter, priceFilter) {
    try {
        const whereCondition = {
            [Op.or]: [
                {
                    [Op.or]: [
                        { title: { [Op.like]: `%${query}%` } },
                        { brand: { [Op.like]: `%${query}%` } },
                        { categories: { [Op.like]: `%${query}%` } },
                    ]
                }
            ],
        };

        if (categoryFilter) {
            whereCondition.categories = { [Op.eq]: categoryFilter };
        }
        let order;
        if (priceFilter) {
            if (priceFilter === 'highest') {
                whereCondition.selling_price = { [Op.ne]: null };
                order = [['selling_price', 'DESC']];
            } else if (priceFilter === 'lowest') {
                whereCondition.selling_price = { [Op.ne]: null };
                order = [['selling_price', 'ASC']];
            }
        }

        const products = await db.product.findAll({
            attributes: ['id', 'product_img', 'title', 'selling_price', 'additional_img'],
            where: whereCondition,
            order: order
        });

        
        if (products.length === 0) {
            return { status: 404, message: 'Product not found', data: null };
        }

        const modifiedResponse = products.map((item) => {
            const defaultValues = getDefaultProductValues();
            Object.keys(item.dataValues).forEach(key => {
                if (item[key] === null) {
                    item[key] = defaultValues[key];
                }
            });
            return item;
        });

        return { status: 200, message: 'Products found', baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: modifiedResponse };
    } catch (error) {
        return { status: 500, message: error.message, data: null };
    }
}

async function getProductById(productId) {
    try {
        const product = await db.product.findByPk(productId, {
            attributes: ['id', 'title', 'brand', 'model', 'categories', 'yom', 'product_img', 'selling_price', 'product_description', 'additional_img']
        });

        if (!product) {
            return { status: 404, msg: 'Product not found', data: null };
        }

        // if (product.additional_img) {
        //     product.additional_img = !Array.isArray(JSON.parse(product.additional_img)) ? [JSON.parse(product.additional_img)] : JSON.parse(product.additional_img)
        // }

        const defaultValues = getDefaultProductValues();
        Object.keys(product.dataValues).forEach(key => {
            if (product[key] === null) {
                product[key] = defaultValues[key];
            }
        });

        return { status: 200, msg: "Fetched Products Successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: product };

    } catch (error) {
        return { status: 500, msg: error.message, data: null };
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

module.exports = { getAllProducts, filterProducts, searchCatalogProduct, getProductById };