
const CarModel = require('../../model/products/carmodel.model');

module.exports = {
    getAllCarModels
};

  async function getAllCarModels() {
    try {
      const carBrands = await CarModel();
      return carBrands;
    } catch (error) {
      throw error;
    }
  }