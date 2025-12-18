const Cart = require("../models/Cart");
const Product = require("../models/Product");

const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.userData.id })
    .populate("products.product");
  
  if (!cart) {
    return res.status(200).json({ message: "Cart not found", cart: [] });
  }
  
  res.status(200).json({ cart });
};

const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;
  const cart = await Cart.findOne({ user: req.userData.id });

  if(!cart) {
    // create a cart and add
    const newCart = await Cart.create({ user: req.userData.id, products: [{ product: productId, quantity }] });
    return res.status(200).json({ message: "Cart created", cart: newCart });
  }
  const product = await Product.findById(productId);
  if(!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  cart.products.push({ product: productId, quantity });
  await cart.save();
  res.status(200).json({ message: "Product added to cart", cart });
}


const updateCart= async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cart = await Cart.findOne({ user: req.userData.id });

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    const productItem = cart.products.find(
      (item) => item.product.toString() === productId
    );

    if (!productItem) {
      return res.status(404).json({ error: "Product not found in cart" });
    }

    productItem.quantity = quantity;

    await cart.save();

    res.status(200).json({
      message: "Cart updated successfully",
      cart,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const deleteCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.userData.id });

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    cart.products = cart.products.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();

    res.status(200).json({
      message: "Product removed from cart",
      cart,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


module.exports = { getCart, addToCart,updateCart,deleteCart};