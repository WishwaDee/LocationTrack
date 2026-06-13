const express = require('express');
const router = express.Router();
const { saveLocation, getLocations } = require('../controllers/locationController');

// Route to save a new location
router.post('/', saveLocation);

// Route to get all locations
router.get('/', getLocations);

module.exports = router;
