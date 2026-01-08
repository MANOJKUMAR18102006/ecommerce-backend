require('dotenv').config();
const express = require("express");
const app = express();
const productsRouter=require("./routes/products");
const cartsRouter=require("./routes/carts");
const authRouter=require("./routes/auth");
const ordersRouter = require("./routes/orders");
const authMiddleware=require("./middlewares/authMiddleware")
const cors=require("cors");
const createDB=require('./config/db');
const User = require('./models/User');
createDB();

app.use(express.json())     

app.use(cors());
app.use((req,res,next)=>{
    console.log(`${req.method} ${req.url}`)
    next();                     //Pass to next middleware/route
})


app.get("/profile",authMiddleware,async(req,res)=>{
    const user=await User.findById(req.userData.id).select("-password");
    res.status(200).json({message:"Profile" ,userData:user})
})

app.put("/profile/update",authMiddleware,async(req,res)=>{
    try{
        const {profilePic, address} = req.body;
        const user = await User.findByIdAndUpdate(
            req.userData.id,
            {profilePic, address},
            {new: true}
        ).select("-password");
        res.status(200).json({message:"Profile updated successfully", userData:user});
    }catch(err){
        res.status(500).json({error:"Failed to update profile"});
    }
})


app.use("/products",productsRouter)
app.use("/carts",authMiddleware,cartsRouter);
app.use("/auth",authRouter);
app.use("/orders",authMiddleware,ordersRouter);

app.listen(process.env.Port,()=>{
    console.log(`Server running at http://localhost:${process.env.Port}`)
})