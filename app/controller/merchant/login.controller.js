const express = require('express');
const router = express.Router();
const validator = require("../../middleware/validator");

const loginService = require('../../service/merchant/login.service');

// Login route
router.post('/merchant', validator.merchantLogin, login);

// Email verification route

async function login(req, res, next) {
    try {
        const loginResponse = await loginService.login(res, req.body);
        res.status(200).json(loginResponse);
    } catch (error) {
        next(error);
    }
}



module.exports = router;
