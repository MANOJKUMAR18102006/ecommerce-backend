const Order = require("../models/Order");
const Cart = require("../models/Cart");

const createOrder = async (req, res) => {
  try {
    const userId = req.userData.id;
    const { billingAddress, paymentMethod } = req.body;

    const cart = await Cart.findOne({ user: userId }).populate(
      "products.product"
    );

    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    let totalPrice = 0;
    let totalQuantity = 0;

    const orderProducts = cart.products.map((item) => {
      totalPrice += item.product.sellingprice * item.quantity;
      totalQuantity += item.quantity;

      return {
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.sellingprice,
      };
    });

    const order = await Order.create({
      user: userId,
      products: orderProducts,
      totalPrice,
      totalQuantity,
      billingAddress,
      paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "pending" : "paid",
    });

    cart.products = [];    //clear the cart after order
    await cart.save();     //save the cart 

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userData.id })
      .populate("products.product")
      .sort({ createdAt: -1 });

    res.status(200).json({ orders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {createOrder,getMyOrders};
