const db = require('../../../../config/database');

async function getAllBrands() {
    try {
        const brands = await db.product.findAll({
            attributes: ['brand'],
            group: ['brand']
        });

        const brandNames = brands.map(brand => brand.brand).filter(brand => brand.trim() !== "");

        if (brandNames.length === 0) {
            return { status: 404, msg: "Brands not found", data: [] }
        }
        return { status: 200, msg: "Brands fetched successfully", data: brandNames };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

module.exports = { getAllBrands };
