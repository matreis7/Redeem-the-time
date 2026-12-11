const mongoose = require('mongoose');

const timeEntrySchema = new mongoose.Schema({
    task:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Task',
        required: true
    },

    date: {
        type: Date,
        default: Date.now
    },

    durationMinutes: {
        type: Number,
        required: true,
        min:[1, 'Duration must be at least 1 minute']
    },

    note: {
        type: String, 
        trim: true
    }
}, {timestamps: true});

module.exports = mongoose.model('TimeEntry', timeEntrySchema);