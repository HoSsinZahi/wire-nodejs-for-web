const express = require('express');
const { getStatus, getLessons } = require('../controllers/apiController');

const router = express.Router();

router.get('/status', getStatus);
router.get('/lessons', getLessons);

module.exports = router;
