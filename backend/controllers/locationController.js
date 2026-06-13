const Location = require('../models/Location');

// @desc    Save a new location
// @route   POST /api/locations
// @access  Public
exports.saveLocation = async (req, res) => {
    try {
        const { latitude, longitude, accuracy, userAgent, googleMapUrl } = req.body;

        // Basic validation
        if (!latitude || !longitude || !accuracy || !userAgent || !googleMapUrl) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const newLocation = new Location({
            latitude,
            longitude,
            accuracy,
            userAgent,
            googleMapUrl
        });

        const savedLocation = await newLocation.save();
        res.status(201).json(savedLocation);
    } catch (error) {
        console.error('Error saving location:', error);
        res.status(500).json({ message: 'Server error while saving location' });
    }
};

// @desc    Get all saved locations
// @route   GET /api/locations
// @access  Public
exports.getLocations = async (req, res) => {
    try {
        const locations = await Location.find().sort({ createdAt: -1 });
        res.status(200).json(locations);
    } catch (error) {
        console.error('Error fetching locations:', error);
        res.status(500).json({ message: 'Server error while fetching locations' });
    }
};
