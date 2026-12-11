const express = require('express');
const router = express.Router();

const Category = require('../models/Category');

// GET all categories
router.get('/', async (req, res) => {                           // route to get all categories
    try {
        const categories = await Category.find();               // fetch all categories from the database
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

// GET a single category by ID
router.get('/:id', async (req, res) => {                           
    try {
        const {id} = req.params;
        const category = await Category.findById(id);

        if(!category){
            return res.status(404).json({message: 'Category not found'});
        }

        res.status(200).json(category);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

// POST (create) a category
router.post('/', async (req, res) => {                          // route to create a new category
    try{
        const category = new Category({                         // create a new category instance
            name: req.body.name,
            description: req.body.description,
            color: req.body.color
        });
        const savedCategory = await category.save();            // save the new category to the database
        res.status(201).json(savedCategory);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

// PUT (update) a category
router.put('/:id', async (req, res) => {
    try {
        const{id} = req.params;
        const updatedCategory = await Category.findByIdAndUpdate(
            id,
            req.body,
            {new: true, runValidators: true}
        );

        if(!updatedCategory){
            return res.status(404).json({message: 'Category not found'});
        }

        res.status(200).json(updatedCategory);

    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

// DELETE a category
router.delete('/:id', async (req, res) => {
    try {
        const{id} = req.params;
        const deletedCategory = await Category.findByIdAndDelete(id);

        if(!deletedCategory){
            return res.status(404).json({message: 'Category not found'});
        }

        res.status(200).json({message: "Category deleted successfully"});

    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

module.exports = router;