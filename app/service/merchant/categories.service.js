// const sequelize = require('../../../config/database');
const categoriesModel = require('../../model/products/categories.model');

module.exports = {
    getAllcategories
};

  async function getAllcategories(page, pageSize) {
    try {
      const categories = await categoriesModel(page, pageSize);
      return categories;
    } catch (error) {
      throw error;
    }
  }