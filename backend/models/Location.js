const mongoose = require('mongoose');

// Define the schema for location data
const locationSchema = new mongoose.Schema({
    latitude: {
        type: Number,
        required: true
    },
    longitude: {
        type: Number,
        required: true
    },
    accuracy: {
        type: Number,
        required: true
    },
    userAgent: {
        type: String,
        required: true
    },
    googleMapUrl: {
        type: String,
        required: true
    }
}, {
    timestamps: true // Automatically creates createdAt and updatedAt fields
});

// Create and export the model
module.exports = mongoose.model('Location', locationSchema);
