const db = require('../../../../config/database');
const {Op} = require('sequelize')

async function addCar(userId, carData) {
    try {
        carData.userId = userId;
        await db.customer_car.create(carData);
        return { status: 201, msg: "Car added successfully" };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
};

async function fetchCarById(userId) {
    try {
        const car = await db.customer_car.findAll({
            where: { userId },
            attributes: ['id', 'userId', 'carImg', 'title', 'brand', 'model', 'yom', 'plateNumber']
        });

        if (!car || car.length === 0) {
            return { status: 404, msg: "Car not found", data: [] };
        }

        const carsWithDefaultValues = car.map(carItem => {
            const defaultValues = getDefaultCarValues();
            const carDetail = {
                id: carItem.id,
                userId: carItem.userId,
                carImg: carItem.carImg,
                title: carItem.title,
                brand: carItem.brand,
                model: carItem.model,
                yom: carItem.yom,
                plateNumber: carItem.plateNumber
            };

            Object.keys(carDetail).forEach(key => {
                if (carDetail[key] === null) {
                    carDetail[key] = defaultValues[key];
                }
            });

            return carDetail;
        });

        return { status: 200, msg: "Car fetched successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: carsWithDefaultValues };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

async function editCarById(carId, updatedData) {
    try {
        const car = await db.customer_car.findByPk(carId);

        if (!car) {
            return { status: 404, msg: "Car not found" }
        }
        await car.update(updatedData);
        return { status: 200, msg: "Car updated successfully" };
    } catch (error) {
        return { status: 500, msg: error.message }
    }
};

const updateUserSelectedCar = async (carId, selectedCar) => {
    try {
        const car = await db.customer_car.findByPk(carId);

        if (!car) {
            return { status: 404, msg: 'Car not found' };
        }

        await car.update({ selectedCar });

        return { status: 200, msg: 'Selected car updated successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
};

async function searchCar(userId, query) {
    try {
        const whereCondition = {
            userId,
            [Op.or]: [
                {
                    [Op.or]: [
                        { title: { [Op.like]: `%${query}%` } },
                        { brand: { [Op.like]: `%${query}%` } },
                        { model: { [Op.like]: `%${query}%` } },
                    ]
                }
            ],
        };

        const cars = await db.customer_car.findAll({
            attributes: ['id', 'carImg', 'title', 'brand', 'model', 'yom', 'plateNumber'],
            where: whereCondition,
        });

        if (cars.length === 0) {
            return { status: 404, msg: 'Cars not found', data: [] };
        }

        const defaultValues = getDefaultCarValues();
        cars.forEach(car => {
            Object.keys(car.dataValues).forEach(key => {
                if (car[key] === null) {
                    car[key] = defaultValues[key];
                }
            });
        });

        return { status: 200, msg: 'Cars found', baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: cars };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

function getDefaultCarValues() {
    return {
        carImg: "",
        title: "",
        brand: "",
        model: "",
        yom: "",
        plateNumber: "",
    };
}

module.exports = { addCar, fetchCarById, editCarById, updateUserSelectedCar, searchCar };