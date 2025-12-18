const User=require("../models/User")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken");

const registerUser = async (req, res) => {
    try {
        const { role,name, email, password } = req.body;
        const exist=await User.findOne({email});
        if(exist){
            res.status(400).json({error:"User already exist"});
            return;
        }
        const hashpassword=await bcrypt.hash(password,10);
        const user = await User.create({ role,name, email, password:hashpassword });
        res.status(201).json({ message: "User created succesfully",user})
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

const getUser = async (req, res) => {
    const users = await User.find();
    console.log(users);
    if (users) {
        res.status(200).json(users);
    } else {
        res.status(404).json({ Error: "students not found" });
    }
}

const loginUser=async(req,res)=>{
    try{
        const {email,password,role}=req.body;
        const user=await User.findOne({email});
        if(!user){
            res.status(400).json({error:"User not found"});
            return;
        }
        const ispassword=await bcrypt.compare(password,user.password);
        if(!ispassword){
            res.status(400).json({error:"Invalid password"});
            return;
        }
        const isrole=await User.find({role});
        if(!isrole){
            res.status(400).json({error:"role is incorrect"})
            return;
        }
        const token=jwt.sign(
            {id:user._id,email:user.email},
            process.env.SECRET_KEY,
            {expiresIn:process.env.JWT_ExpiresIn}
        )
        res.status(200).json({message:"Login Succesfully",token});
    }catch(err){
        res.status(400).json({error:err.message});
    }
}


module.exports={registerUser,getUser,loginUser}