const db = require("../../../../config/database");
const ratingReviewService = require("./rating_reviewService");

async function getProductById(productId) {
    try {
        const product = await db.product.findByPk(productId, {
            attributes: ['id', 'title', 'part_number', 'brand', 'model', 'categories', 'product_img', 'selling_price', 'product_description', 'additional_img']
        });

        if (!product) {
            return { status: 404, msg: 'Product not found', data: [] };
        }

        const defaultProductValues = getDefaultProductValues();
        Object.keys(product.dataValues).forEach(key => {
            if (product[key] === null) {
                product[key] = defaultProductValues[key];
            }
        });

        const { data: ratingReviewData } = await ratingReviewService.fetchRatingReviewById(productId);

        const averageRating = ratingReviewData.averageRating;
        const totalReviews = ratingReviewData.totalReviews;

        return {
            status: 200,
            msg: "Fetched Products Successfully",
            baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/",
            data: {
                productDetail: product,
                averageRating: averageRating,
                totalReviews: totalReviews
            }
        };

    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

function getDefaultProductValues() {
    return {
        title: "",
        part_number: "",
        brand: "",
        model: "",
        categories: "",
        product_img: "",
        selling_price: 0,
        product_description: "",
        additional_img: []
    };
}

module.exports = { getProductById };