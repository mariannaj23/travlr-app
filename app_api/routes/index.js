const express = require('express');
const router = express.Router();

const authController = require('../controllers/auth.controller');
const tripsController = require('../controllers/trips');

// JWT middleware
const jwt = require('express-jwt');

const auth = jwt({
  secret: 'MY_SECRET_KEY',
  algorithms: ['HS256']
});

// LOGIN ROUTE
router.post('/login', authController.login);

// PROTECTED TRIP ROUTES
router.post('/trips', auth, tripsController.tripsCreate);
router.put('/trips/:tripid', auth, tripsController.tripsUpdateOne);
router.delete('/trips/:tripid', auth, tripsController.tripsDeleteOne);

// PUBLIC ROUTES (if needed)
router.get('/trips', tripsController.tripsList);
router.get('/trips/:tripid', tripsController.tripsReadOne);

module.exports = router;