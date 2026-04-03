const express = require('express');
const { getSummary } = require('../controllers/dashboardController');
const authorize = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/summary', authorize(['ADMIN', 'ANALYST']), getSummary);

module.exports = router;