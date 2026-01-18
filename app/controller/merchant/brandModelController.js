
const getAllBrandsAndModel = require('../../service/merchant/brandAndModel');

module.exports = {
    getBrandModel,
}

async function getBrandModel(req, res, next){
    const brand = req.params.brand
    try {
        const brandModel = await getAllBrandsAndModel(brand);
        const models = brandModel.map(item => item.model);
        res.send(models)
    } catch (err) {
        res.send(err.message)
    }
}