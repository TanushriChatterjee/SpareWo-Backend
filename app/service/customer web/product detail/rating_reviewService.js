const db = require('../../../../config/database');
const { Op } = require('sequelize')

async function createRatingReview(userId, productId, data) {
    try {
        if (!data.images) data.images = [];
        const user = db.user.findByPk(userId);
        if (!user) {
            return { status: 404, msg: "User not found" }
        }
        const product = db.user.findByPk(productId);
        if (!product) {
            return { status: 404, msg: "Product not found" }
        }
        data.userId = userId;
        data.productId = productId;
        await db.rating_review.create(data);
        return { status: 201, msg: "Rating and Review created successfully" };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function fetchRatingReviewById(productId) {
    try {
        const product = await db.product.findByPk(productId);
        if (!product) {
            await db.rating_review.destroy({ where: { productId } });
        }
        const data = await db.rating_review.findAll({
            where: { productId },
            attributes: ['id', 'userId', 'productId', 'name', 'rating', 'review', 'images']
        });

        if (data.length === 0) {
            return { status: 404, msg: "Rating and Review not found", data: [] };
        }

        const defaultValues = getDefaultRatingReviewValues();

        const ratingReviewsWithDefaultValues = data.map(item => {
            const ratingReview = {
                id: item.id,
                userId: item.userId,
                productId: item.productId,
                name: item.name,
                rating: item.rating,
                review: item.review,
                images: item.images
            };

            Object.keys(ratingReview).forEach(key => {
                if (ratingReview[key] === null) {
                    ratingReview[key] = defaultValues[key];
                }
            });

            return ratingReview;
        });

        const totalRatings = ratingReviewsWithDefaultValues.length;
        const totalRatingSum = ratingReviewsWithDefaultValues.reduce((sum, review) => sum + review.rating, 0);
        const averageRating = (totalRatingSum / totalRatings).toFixed(1);

        return {
            status: 200,
            msg: "Rating and Review fetched successfully",
            baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/",
            data: {
                details: ratingReviewsWithDefaultValues,
                averageRating: parseFloat(averageRating),
                totalReviews: totalRatings
            }
        };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] }
    }
}

async function filterRatingReviews(productId, rating, includeImages = false) {
    try {
        let whereClause = {
            productId,
        };

        if (rating) {
            if (isNaN(rating) || rating < 1 || rating > 5) {
                return { status: 400, msg: "Rating should be between 1 and 5", data: [] };
            }

            let lowerBound, upperBound;

            if (rating === 5) {
                lowerBound = 4.5;
                upperBound = 5;
            } else {
                lowerBound = rating - 0.5;
                upperBound = rating + 0.45;
            }

            whereClause.rating = {
                [Op.between]: [lowerBound, upperBound]
            };
        }

        if (includeImages) {
            whereClause.images = {
                [Op.not]: null,
                [Op.ne]: []
            };
        }

        const data = await db.rating_review.findAll({
            where: whereClause,
            attributes: ['id', 'userId', 'productId', 'name', 'rating', 'review', 'images']
        });

        if (data.length === 0) {
            return { status: 404, msg: "No rating reviews found for the specified criteria", data: [] };
        }

        const defaultValues = getDefaultRatingReviewValues();

        const ratingReviewsWithDefaultValues = data.map(item => {
            const ratingReview = {
                id: item.id,
                userId: item.userId,
                productId: item.productId,
                name: item.name,
                rating: item.rating,
                review: item.review,
                images: item.images
            };

            Object.keys(ratingReview).forEach(key => {
                if (ratingReview[key] === null) {
                    ratingReview[key] = defaultValues[key];
                }
            });

            return ratingReview;
        });

        return { status: 200, msg: "Rating reviews filtered successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: ratingReviewsWithDefaultValues };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

function getDefaultRatingReviewValues() {
    return {
        userId: 0,
        productId: 0,
        name: "",
        rating: 0,
        review: "",
        images: []
    };
}

module.exports = { createRatingReview, fetchRatingReviewById, filterRatingReviews };