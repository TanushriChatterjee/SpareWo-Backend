const serveService = require('../../service/merchant/serve.service');
const express = require('express');
const router = express.Router();

router.get('/showServices/:merchantId', showServicesByMerchant);
router.post('/addService', addService);

async function showServicesByMerchant (req, res) {
    const {merchantId} = req.params
    const services = await serveService.showServices(merchantId);
    res.json(services);

}

async function addService (req, res) {
    
    const service = await serveService.addService(req.body);
    res.json(service);
}

module.exports = router;