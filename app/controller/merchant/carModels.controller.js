const express = require('express');
const router = express.Router();
const carModelService = require('../../service/merchant/carModels.service');

router.get('/carModels',carModels); 

module.exports = router;

async function carModels(req, res) {
    const carBrands = await carModelService.getAllCarModels();
    res.send(carBrands);
}