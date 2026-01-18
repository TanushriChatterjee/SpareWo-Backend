const { QueryTypes } = require('sequelize');
const db = require('../../../config/database');

module.exports = categories;

async function categories(page, pageSize) {
  const offset = (page - 1) * pageSize;
  const limit = pageSize;

  try {
    const categories = await db.sequelize.query(
      'SELECT * FROM `categories` LIMIT :limit OFFSET :offset',
      {
        type: QueryTypes.SELECT,
        replacements: { limit, offset },
      }
    );

    return categories;
  } catch (error) {
    throw error;
  }
}
