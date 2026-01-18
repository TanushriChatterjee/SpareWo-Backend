
const YearModel = require('../../model/products/years.model');

module.exports = {
    getAllYears
};

  async function getAllYears() {
    try {
      const yearModel = await YearModel();
      return yearModel;
    } catch (error) {
      throw error;
    }
  }
