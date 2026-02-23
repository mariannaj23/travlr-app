const express = require('express');
const router = express.Router();

// controllers
const ctrlTravel = require('../controllers/travlr');

/* GET travel page */
router.get('/', ctrlTravel.travel);

module.exports = router;
