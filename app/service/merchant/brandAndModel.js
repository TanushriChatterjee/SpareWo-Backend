const brandAndModels = require('../../model/products/brandAndModel');

module.exports = getAllBrandsAndModel;

  async function getAllBrandsAndModel(brand) {
    try {
      const BrandAndModel = await brandAndModels(brand);
      return BrandAndModel;
    } catch (error) {
      throw error;
    }
  }