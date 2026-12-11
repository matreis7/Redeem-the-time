const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const TimeEntry = require('../models/TimeEntry');
const Task = require('../models/Task');

// POST || create a time entry
router.post('/', async(req, res) => {
    try {
        const{task, durationMinutes, note} = req.body;

        if(!mongoose.Types.ObjectId.isValid(task)) {
            return res.status(400).json({
                message: 'Invalid Task ID'
            });
        }

        //check if task exists
        const existingTask = await Task.findById(task);

        if(!existingTask){
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        //create the time entry
        const timeEntry = new TimeEntry({
            task,durationMinutes,
            note
        });

        const savedEntry = await timeEntry.save();

        res.status(201).json(savedEntry);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});                                                                                                                                                                                    

module.exports = router;
