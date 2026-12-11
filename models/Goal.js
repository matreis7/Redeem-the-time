const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        trim: true,
        default: ''
    },

    targetMinutes: {
        type: Number,
        required: true,
        min: [1, 'Target must be at least 1 minute']
    },

    period: {
        type: String,
        enum: ['daily', 'weekly' ,'monthly'],
        required: true
    },

    startDate: {
        type: Date,
        required: true
    },

    endDate: {
        type: Date,
        required: true,
        validate: {
            validator: function(value){
                return value > this.startDate;
            },
            message: 'End date must be after start date'
        }
    },
},{ timestamps: true });

module.exports = mongoose.model('Goal', goalSchema);
