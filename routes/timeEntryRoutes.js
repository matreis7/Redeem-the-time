const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const TimeEntry = require('../models/TimeEntry');
const Task = require('../models/Task');

// GET all times entries
router.get('/', async (req, res) => {                           
    try {
        const timeEntries = await TimeEntry.find();              
        res.status(200).json(timeEntries);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

// POST (create) a time entry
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
        res.status(400).json({message: error.message});
    }
});    

// PUT (update) a TimeEntry
router.put('/:id', async (req, res) => {
    try {
        const{id} = req.params;

        //validate TimeENtry ID
        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid TimeEntry ID'
            });
        }

        //validate the Task if it is being changed
        if(req.body.task){
            if(!mongoose.Types.ObjectId.isValid(req.body.task)) {
                return res.status(400).json({message: 'Invalid Task ID'});
            }

            const existingTask = await Task.findById(req.body.task);

            if(!existingTask){
                return res.status(404).json({message: 'Task not found'});
            }
        }

        const updatedTimeEntry = await TimeEntry.findByIdAndUpdate(
            id,
            req.body,
            {new: true, runValidators: true}
        );

        if(!updatedTimeEntry){
            return res.status(404).json({message: 'TimeEntry not found'});
        }

        res.status(200).json(updatedTimeEntry);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

// DELETE a TimeEntry
router.delete('/:id', async (req, res) => {
    try {
        const{id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid TImeEntry ID'
            });
        }

        const deletedTimeEntry = await TimeEntry.findByIdAndDelete(id);

        if(!deletedTimeEntry){
            return res.status(404).json({message: 'TimeEntry not found'});
        }

        res.status(200).json({message: "TimeEntry deleted successfully"});

    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

module.exports = router;
