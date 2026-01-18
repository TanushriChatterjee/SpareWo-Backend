const {incomeExpense} = require('../../model/dashboard/incomeExpensesModel')

module.exports = {
    getIncomeExpense,
}

async function getIncomeExpense(merchant_id) {
    try {
        const incomeExpenses = await incomeExpense(merchant_id)
        return incomeExpenses
    } catch (error) {
        throw error
    }
}