const express = require('express');
const { createRecord, getRecords, deleteRecord } = require('../controllers/recordController');
const authorize = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', authorize(['ADMIN']), createRecord);
router.get('/', authorize(['ADMIN', 'ANALYST', 'VIEWER']), getRecords);
router.delete('/:id', authorize(['ADMIN']), deleteRecord);

module.exports = router;