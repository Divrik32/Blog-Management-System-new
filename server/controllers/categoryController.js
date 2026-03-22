const Category = require("../models/Category");

// create category
exports.createCategory = async (req,res)=>{
    try{
        const category = await Category.create(req.body);
        res.status(201).json(category);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
}

// get categories
exports.getCategories = async (req,res)=>{
    try{
        const categories = await Category.find();
        res.json(categories);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
}