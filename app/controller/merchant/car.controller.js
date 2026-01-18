const express = require('express');
const router = express.Router();
const carService = require('../../service/merchant/car.service');

router.get('/carBrands',carBrands); 

module.exports = router;

async function carBrands(req, res) {
    const carBrands = await carService.getAllCarBrands();
    res.send(carBrands);
}