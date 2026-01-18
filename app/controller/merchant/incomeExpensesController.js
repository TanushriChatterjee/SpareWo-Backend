const incomeExpensesServices = require('../../service/merchant/incomeExpensesService');

module.exports = {
    incomeExpenses,
}

async function incomeExpenses (req, res){
    const merchant_id = req.params.merchantId
    const incomeExpense = await incomeExpensesServices.getIncomeExpense(merchant_id)

    let totalIncome = 0;
    let totalExpense = 0;

    for (const item of incomeExpense) {
        const cost_price = item.selling_price/1.3
        const expense = (item.in_stock + item.item_sold) * parseFloat(cost_price);
        const income = item.item_sold * parseFloat(item.selling_price);
        totalIncome += income;
        totalExpense += expense;
        item.income = income;
        item.expense = expense;
    }

    const incomePercentage = ((totalIncome / (totalIncome + totalExpense)) * 100).toFixed(0) ;
    const expensePercentage = ((totalExpense / (totalIncome + totalExpense)) * 100).toFixed(0) ;

    res.send({"income" : incomePercentage, "expense" : expensePercentage});
}
