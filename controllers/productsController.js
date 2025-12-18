const Product=require("../models/Product");

const getproducts=async(req,res)=>{
    const products=await Product.find();
    console.log(products);
    if(products){
        res.status(200).json(products);
    }else{
        res.status(404).json({Error:"products not found"});
    }
};

const postproducts=async(req,res)=>{
    try{
        const count=await Product.countDocuments();
        const newId=count+1;
        const {name,sellingprice,originalprice,image}=req.body;
        const products=await Product.create({product_id:newId,name,sellingprice,originalprice,image});
        res.status(201).json({message:"Product created successfully",products});
    }catch(err){
        res.status(400).json({error:err.message});
    }
};

module.exports={getproducts,postproducts};