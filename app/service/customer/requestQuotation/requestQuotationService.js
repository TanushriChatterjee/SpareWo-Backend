const db = require("../../../../config/database");

async function createRequestQuotation(userId, body) {
    try {
        const { cars } = body;

        const user = await db.user.findOne({
            where: {
                id: userId,
            },
        });

        if (!user) {
            throw { status: 404, msg: 'User not found' };
        }

        if (user) {
            const userCars = user.cars.split(',').map(car => car.trim());

            if (!userCars.includes(cars)) {
                return { status: 404, msg: 'Car not found' };
            }
        }

        await db.requestquotation.create({ ...body, userId: parseInt(userId) });

        return { status: 201, msg: 'Request quotation created successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function viewRequestQuotationById(userId) {
    try {
        const user = await db.user.findByPk(userId);

        if (!user) {
            return { status: 404, msg: "User not found", data: null }
        }

        const quotation = await db.requestquotation.findAll({
            where: {
                userId,
            },
            attributes: ['id', 'userId', 'cars', 'brand', 'model', 'partName', 'partModel', 'partNumber', 'partDescription', 'name', 'countryCode', 'phone', 'email', 'deliveryLocation', 'quotationStatus']
        });

        if (quotation.length === 0) {
            throw { status: 404, msg: 'Request Quotation not found', data: null };
        }

        const defaultValues = getDefaultQuotationValues();
        quotation.forEach(quotation => {
            Object.keys(quotation.dataValues).forEach(key => {
                if (quotation[key] === null) {
                    quotation[key] = defaultValues[key];
                }
            });
        });

        return { status: 200, msg: 'Request quotation fetched successfully', data: quotation };

    } catch (error) {
        return { status: 500, msg: error.message, data: null };
    }
}

async function requestQuotationStatusUpdate(quotationId, data) {
    try {
        const quotation = await db.requestquotation.findByPk(quotationId);
        if (!quotation) {
            return { status: 404, msg: ` Request Quotation not found` };
        }
        await db.requestquotation.update(
            {
                quotationStatus: data.quotationStatus,
            },
            {
                where: { id: quotationId },
            }
        );
        return { status: 200, msg: "status updated" };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function getNotificationById(userId) {
    try {
        const quotation = await db.requestquotation.findAll({
            attributes: ["id", "userId", "name", "cars", "brand", "model", "partNumber", "partName", "partModel", "quotationStatus", "deliveryLocation"],
            where: { userId },
        });

        if (quotation.length > 0) {
            quotation.forEach((quote) => {
                quote.quotationStatus = getRequestQuotationStatusCustomerMessage(quote.quotationStatus);
            });

            const defaultValues = getDefaultQuotationValues();
            quotation.forEach(quotation => {
                Object.keys(quotation.dataValues).forEach(key => {
                    if (quotation[key] === null) {
                        quotation[key] = defaultValues[key];
                    }
                });
            });

            return { status: 200, msg: 'Request quotation fetched successfully', data: quotation };
        } else return { status: 404, msg: "User Not found", data: null };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

function getRequestQuotationStatusCustomerMessage(status) {
    switch (status) {
        case "Pending":
            return `Your quotation request is pending review. We'll get back to you shortly.`;
        case "Approved":
            return `Your quotation request has been received`;
        case "In-Progress":
            return `Your quotation request is currently in progress.`;
        case "Ready":
            return `Your quotation request is ready.`;
        case "Rejected":
            return `We regret to inform you that your quotation request has been rejected.`;
        default:
            return "Invalid status.";
    }
}

function getDefaultQuotationValues() {
    return {
        userId: 0,
        cars: "",
        brand: "",
        model: "",
        partName: "",
        partModel: "",
        partNumber: "",
        partDescription: "",
        name: "",
        countryCode: "+256",
        phone: "",
        email: "",
        deliveryLocation: "",
        quotationStatus: "Pending",
    };
}

module.exports = { createRequestQuotation, viewRequestQuotationById, requestQuotationStatusUpdate, getNotificationById };
