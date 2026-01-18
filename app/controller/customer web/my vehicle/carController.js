const carService = require('../../../service/customer web/my vehicle/carService');

async function addUserCar(req, res) {
    try {
        const { userId } = req.params;
        const carData = await req.body;
        const carImage = req.files["car_img"]?.[0];
        carData.carImg = carImage ? carImage.filename : null;
        const carItem = await carService.addCar(userId, carData);
        res.status(carItem.status).json(carItem);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
};

async function fetchUserCar(req, res) {
    try {
        const { userId } = req.params;
        const carItems = await carService.fetchCarById(userId);
        console.log(carItems)
        res.status(carItems.status).json(carItems);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
};

async function updateCar(req, res) {
    try {
        const { carId } = req.params;
        const updatedData = req.body;
        const carImage = req.files["car_img"]?.[0];
        if (carImage != null) {

            updatedData.carImg = carImage ? carImage.filename : null;
        }
        const carItem = await carService.editCarById(carId, updatedData);
        res.status(carItem.status).json(carItem);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
};

const updateUserSelectedCar = async (req, res) => {
    const { carId } = req.params;
    const { selectedCar } = req.body;

    try {
        const result = await carService.updateUserSelectedCar(carId, selectedCar);
        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
};

async function searchCar(req, res) {
    try {
        const { userId } = req.params;
        const { query } = req.query;
        const searchResult = await carService.searchCar(userId, query);

        res.status(searchResult.status).json(searchResult);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
};

module.exports = { addUserCar, fetchUserCar, updateCar, updateUserSelectedCar, searchCar };