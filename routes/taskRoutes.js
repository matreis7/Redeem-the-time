const express = require('express');
const router = express.Router();

const Task = require('../models/Task');
const TimeEntry = require('../models/TimeEntry');

// GET all tasks
router.get('/', async(req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
})

// GET a single task by ID
router.get('/:id', async (req, res) => {                           
    try {
        const {id} = req.params;
        const task = await Task.findById(id);

        if(!task){
            return res.status(404).json({message: 'Task not found'});
        }

        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

// POST (create) a task
router.post('/', async (req, res) => {                       
    try{
        const task = new Task({                        
            title: req.body.title,
            description: req.body.description,
            completed: req.body.completed,
            dueDate: req.body.dueDate,
            category: req.body.category
        });

        const savedTask = await task.save();           
        res.status(201).json(savedTask);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

// PUT (update) a task
router.put('/:id', async (req, res) => {
    try {
        const{id} = req.params;
        const updatedTask = await Task.findByIdAndUpdate(
            id,
            req.body,
            {new: true, runValidators: true}
        );

        if(!updatedTask){
            return res.status(404).json({message: 'Task not found'});
        }

        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

// DELETE a task
router.delete('/:id', async (req, res) => {
    try {
        const{id} = req.params;

        // check whether the tasks exists
        const task = await Task.findById(id);

        if(!task){
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        await TimeEntry.deleteMany({task : id});
        
        await Task.findByIdAndDelete(id);
        
        res.status(200).json({message: "Task and associated time entries deleted successfully"});

    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

module.exports = router;