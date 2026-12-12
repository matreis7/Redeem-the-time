const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const Goal = require('../models/Goal');

// GET all goals
router.get('/', async(req, res) =>{
    try {
        const goals = await Goal.find();
        res.status(200).json(goals);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

// GET a goal task by ID
router.get('/:id', async(req, res) =>{
    try {
        const {id} = req.params;

        //validate Goal ID
        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid Goal ID'
            });
        }

        const goal = await Goal.findById(id);

        if(!goal){
            return res.status(404).json({message: 'Goal not found'});
        }

        res.status(200).json(goal);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

// POST (create) a goal
router.post('/', async(req, res) =>{
    try {
        const goal = new Goal({
            title: req.body.title,
            description: req.body.description,
            targetMinutes: req.body.targetMinutes,
            period: req.body.period,
            startDate: req.body.startDate,
            endDate: req.body.endDate
        });
        
        const savedGoal = await goal.save();

        res.status(201).json(savedGoal);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

// PUT (update) a task
router.put('/:id', async (req, res) => {
    try {
        const{id} = req.params;

        //validate Goal ID
        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid Goal ID'
            });
        }

        const goal = await Goal.findById(id);

        if(!goal){
            return res.status(404).json({message: 'Goal not found'});
        }

        goal.title = req.body.title ?? goal.title ;
        goal.description = req.body.description ?? goal.description ;
        goal.targetMinutes = req.body.targetMinutes ?? goal.targetMinutes ;
        goal.period = req.body.period ?? goal.period ;
        goal.startDate = req.body.startDate ?? goal.startDate ;
        goal.endDate = req.body.endDate ?? goal.endDate ;

        const updatedGoal = await goal.save();

        res.status(200).json(updatedGoal);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

// DELETE a goal
router.delete('/:id', async (req, res) => {
    try {
        const{id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid Goal ID'
            });
        }

        const deletedGoal = await Goal.findByIdAndDelete(id);

        if(!deletedGoal){
            return res.status(404).json({message: 'Goal not found'});
        }

        res.status(200).json({message: "Goal deleted successfully"});

    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

module.exports = router;