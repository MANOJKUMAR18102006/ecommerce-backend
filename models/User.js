const mongoose=require("mongoose");

const userSchema=new mongoose.Schema(
    {
        name:{type:String,required:true},
        role:{type:String,required:true},
        email:{type:String,required:true},
        password:{type:String,required:true},
        profilePic:{type:String,default:""},
        address:{
            name:{type:String,default:""},
            phone:{type:String,default:""},
            street:{type:String,default:""},
            city:{type:String,default:""},
            state:{type:String,default:""},
            pincode:{type:String,default:""}
        }
    },
    {timestamps:true}
);

module.exports=mongoose.model("users",userSchema);