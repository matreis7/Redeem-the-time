const mongoose = require('mongoose'); // import mongoose module

// define schema for category
const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Category name is required'],
        unique: true,
        trim: true
    },

    description: {
        type: String,
        trim: true
    },

    color: {
        type: String,
        default: '#64748b'
    }
}, { timestamps: true }); // automatically add createdAt and updatedAt fields

// create model for category
module.exports = mongoose.model('Category', categorySchema);