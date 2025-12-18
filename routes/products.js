const express=require("express");
const { postproducts, getproducts } = require("../controllers/productsController");

const router=express.Router();

router.get("/",getproducts);

router.post("/add",postproducts)

module.exports=router;