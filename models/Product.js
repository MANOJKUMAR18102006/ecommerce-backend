const mongoose=require("mongoose");

const productSchema=new mongoose.Schema(
    {
        product_id:{type:Number,unique:true},
        name:{type:String,required:true},
        sellingprice:{type:Number,required:true},
        originalprice:{type:Number,required:true},
        image:{type:String,required:true},
    },
    {timestamps:true}
);

module.exports=mongoose.model("products",productSchema);