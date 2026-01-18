const rating_reviewService = require('../../../service/customer web/product detail/rating_reviewService');

async function createRatingReview(req, res, next) {
    try {
        const { userId, productId } = req.params;
        const responseData = req.body;
        const images = req.files["product_img"];
        const filenames = images ? images.map((file) => file.filename) : [];
        responseData.images = filenames.length > 0 ? filenames : null;
        const item = await rating_reviewService.createRatingReview(userId, productId, responseData);
        res.status(item.status).json(item);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function fetchRatingReview(req, res) {
    try {
        const { productId } = req.params;
        const items = await rating_reviewService.fetchRatingReviewById(productId);
        res.status(items.status).json(items);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function filterRatingReviewsByRatings(req, res) {
    try {
        const { productId } = req.params;
        const { rating, includeImages } = req.query;

        const result = await rating_reviewService.filterRatingReviews(productId, parseFloat(rating), includeImages);
        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = { createRatingReview, fetchRatingReview, filterRatingReviewsByRatings };