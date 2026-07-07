const express = require('express');
const { getHomePage, getAboutPage } = require('../controllers/pageController');

const router = express.Router();

router.get('/', getHomePage);
router.get('/about', getAboutPage);

module.exports = router;
