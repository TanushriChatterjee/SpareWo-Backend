const express = require('express');
const router = express.Router();
const categoriesService = require('../../service/merchant/categories.service');

router.get('/get',categories); 

module.exports = router;

async function categories(req, res) {
    const page = parseInt(req.query.page) || 1; 
    const pageSize = parseInt(req.query.pageSize) || 10; 
   

  try {
    
    const categories = await categoriesService.getAllcategories(page, pageSize);
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }

}

