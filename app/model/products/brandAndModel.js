// SELECT cm.* FROM car_models AS cm JOIN car_brands AS cb ON cm.car_makeid = cb.id WHERE cb.part_name = 'YourBrandName';
// SELECT cm.* FROM car_models AS cm JOIN car_brand AS cb ON cm.car_makeid = cb.id WHERE cb.part_name = 'TOYOTA';

const { QueryTypes } = require('sequelize');
const db  = require('../../../config/database');

module.exports =brandAndModels;

async function brandAndModels(brandName) {
    const brandAndModels = await db.sequelize.query(
        `SELECT cm.* FROM car_models AS cm JOIN car_brand AS cb ON cm.car_makeid = cb.id WHERE cb.part_name = '${brandName}'`,
        { type: QueryTypes.SELECT }
    );

    return brandAndModels;
}