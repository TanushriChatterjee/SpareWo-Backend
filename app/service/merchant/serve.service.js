const db = require('../../../config/database');
// const ServeModel = require('../../modelNew/products/serve.model');

module.exports = {
    showServices,
    addService
};

async function showServices(merchant) {
    try{
         const services = await db.services.findAll({
    where: {
      merchantId: merchant,
    },
  });
        return services;
    }catch (error) {
        throw new Error(`Error creating product: ${error.message}`);
      }
}

async function addService(serviceData) {
    try{
        const service = await db.services.create(serviceData);
        return service;
    }catch (error) { throw new Error(`Error creating service: ${error.message}`); }
}