const mongoose=require("mongoose");

const cartSchema=new mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"users",required:true,
        },
        products:[
            {
                product:{
                    type:mongoose.Schema.Types.ObjectId,
                    ref:"products",required:true,
                },
                quantity:{
                    type:Number,required:true,min:1,default:1
                },
            }
        ]
    },
    {timestamps:true}
);

module.exports=mongoose.model("Cart",cartSchema);