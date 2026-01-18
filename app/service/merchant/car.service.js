const CarModel = require('../../model/products/car.model');

module.exports = {
  getAllCarBrands
};

  async function getAllCarBrands() {
    try {
      const carBrands = await CarModel();
      return carBrands;
    } catch (error) {
      throw error;
    }
  }

 