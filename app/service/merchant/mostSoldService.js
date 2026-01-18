const {mostSold} = require('../../model/dashboard/mostSoldModel')

module.exports = {
    getMostSold,
}

async function getMostSold(merchant_id){
    return await mostSold(merchant_id)
}