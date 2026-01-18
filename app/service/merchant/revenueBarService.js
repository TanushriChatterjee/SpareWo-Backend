// SELECT 
//     DATE_FORMAT(order_date, '%Y-%m') AS month,
//     COUNT(*) AS order_count,
//     SUM(order_amount) AS total_amount
// FROM 
//     orders
// WHERE 
//     order_date >= DATE_SUB(CURRENT_DATE, INTERVAL 6 MONTH)
// GROUP BY 
//     month
// ORDER BY 
//     month;
