const express = require("express");
const router = express.Router();
const {createOrder,getMyOrders}= require("../controllers/orderController");

router.post("/create", createOrder);
router.get("/my-orders", getMyOrders);

module.exports = router;
