const express = require('express');
const router = express.Router();
const yearsService = require('../../service/merchant/years.service');

router.get('/view-years',years); 

module.exports = router;

async function years(req, res) {
    const years = await yearsService.getAllYears();
    res.send(years);
}