const db = require('../../../../config/database');

async function createServiceRequest(userId, serviceRequest, body) {
    try {
        const user = await db.user.findByPk(userId);
        if (!user) {
            return { status: 404, msg: "User not found" };
        }

        let serviceType;

        if (!['carwash', 'diagnosis', 'service'].includes(serviceRequest)) {
            return {
                status: 400,
                msg: 'Service Request should be either carwash or diagnosis or service',
            };
        }

        if (serviceRequest === 'carwash') {
            const validCarwashTypes = ['standard wash', 'executive wash', 'delux wash'];

            if (body.serviceType && validCarwashTypes.includes(body.serviceType.toLowerCase())) {
                serviceType = body.serviceType.toLowerCase();
            } else {
                return {
                    status: 400,
                    msg: 'Service Type for carwash should be either standard wash or executive wash or delux wash'
                };
            }
        }
        if (serviceRequest === 'diagnosis') {
            const validDiagnosisTypes = ['full diagnosis', 'computerised diagnosis', 'suspension check', 'engine check', 'breakdown services', 'maintenance'];

            if (body.serviceType && validDiagnosisTypes.includes(body.serviceType.toLowerCase())) {
                serviceType = body.serviceType.toLowerCase();
            } else {
                return {
                    status: 400,
                    msg: 'Service Type for diagnosis should be either full diagnosis or computerised diagnosis or suspension check or engine check or breakdown services or maintenance',
                };
            }
        }
        if (serviceRequest === 'service') {
            const validServiceTypes = ['full service', 'half service', 'quarter service'];

            if (body.serviceType && validServiceTypes.includes(body.serviceType.toLowerCase())) {
                serviceType = body.serviceType.toLowerCase();
            } else {
                return {
                    status: 400,
                    msg: 'Service Type for service should be either full service or half service or quarter service'
                };
            }
        }

        const service = await db.requestservice.create({
            ...body,
            serviceRequest: serviceRequest,
            userId: userId,
            serviceType: serviceType || null,
        });

        const formattedService = {
            id: service.id,
            serviceStatus: service.serviceStatus,
            serviceRequest: service.serviceRequest,
            serviceType: service.serviceType
        }

        return { status: 201, msg: 'Service request created successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function viewRequestServiceById(userId) {
    try {
        const user = await db.user.findByPk(userId);

        if (!user) {
            return { status: 404, msg: "User not found", data: null }
        }
        const service = await db.requestservice.findAll({
            where: {
                userId,
            },
            attributes: ['id', "userId", "userName", "serviceRequest", "serviceType", "countryCode", "phone", "email", "location", "fromDate", "toDate", "fromTime", "toTime"]
        });

        if (service.length === 0) {
            throw { status: 404, msg: 'Request Service not found', data: null };
        }

        const defaultValues = getDefaultServiceValues();
        service.forEach(service => {
            Object.keys(service.dataValues).forEach(key => {
                if (service[key] === null) {
                    service[key] = defaultValues[key];
                }
            });
        });
        return { status: 200, msg: 'Request service fetched successfully', data: service };

    } catch (error) {
        return { status: 500, msg: error.message, data: null };
    }
}

async function requestServiceStatusUpdate(serviceId, data) {
    try {
        const service = await db.requestservice.findByPk(serviceId);
        if (!service) {
            return { status: 404, msg: ` Request Service not found` };
        }
        await db.requestservice.update(
            {
                serviceStatus: data.serviceStatus,
            },
            {
                where: { id: serviceId },
            }
        );
        return { status: 200, msg: "status updated" };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function getNotificationById(userId) {
    try {
        const service = await db.requestservice.findAll({
            attributes: ["id", "userId", "serviceRequest", "serviceType", "userName", "serviceStatus", "location"],
            where: { userId },
        });

        if (service.length > 0) {
            service.forEach((s) => {
                s.serviceStatus = getRequestServiceStatusCustomerMessage(s.serviceStatus, s.serviceRequest);
            });

            const defaultValues = getDefaultServiceValues();
            service.forEach(service => {
                Object.keys(service.dataValues).forEach(key => {
                    if (service[key] === null) {
                        service[key] = defaultValues[key];
                    }
                });
            });
            return { status: 200, msg: 'Request service fetched successfully', data: service };
        } else return { status: 404, msg: "User Not found", data: null };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

function getRequestServiceStatusCustomerMessage(status, serviceRequest) {
    switch (status) {
        case "Pending":
            return `Your service request for ${serviceRequest} is pending approval.`;
        case "Approved":
            return `Your service request for ${serviceRequest} has been received and is scheduled.`;
        case "In-Progress":
            return `Your service request for ${serviceRequest} is currently in progress.`;
        case "Completed":
            return `Your service request for ${serviceRequest} has been successfully completed.`;
        case "Rejected":
            return `We regret to inform you that your service request for ${serviceRequest} has been rejected.`;
        default:
            return "Invalid status.";
    }
}

function getDefaultServiceValues() {
    return {
        userId: 0,
        serviceRequest: "",
        serviceType: "",
        description: "",
        userName: "",
        name: "",
        countryCode: "+256",
        phone: "",
        email: "",
        location: "",
        serviceStatus: "Pending",
    };
}

module.exports = { createServiceRequest, viewRequestServiceById, requestServiceStatusUpdate, getNotificationById };