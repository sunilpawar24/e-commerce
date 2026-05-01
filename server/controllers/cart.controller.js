const cartModel = require("../models/cart.model");
const cartService = require("../services/cart.service");

// Add To Cart
module.exports.AddToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    const item = { productId, quantity: quantity || 1 };

    let cart = await cartModel.findOne({ userId });
    
    if (cart) {
      const existProduct = cart.items.find((val) => val.productId.equals(productId));
      if (existProduct) {
        return res.status(400).json({ message: "Product is already in your cart" });
      }
    }

    const updatedCart = await cartService.addToCart({ userId, item });

    return res
      .status(200)
      .json({ message: "Item added to cart successfully", cart: updatedCart });
  } catch (error) {
    console.error("Add to cart error:", error);
    return res.status(400).json({ message: error.message });
  }
};

// Get Cart
module.exports.GetCart = async (req, res) => {
  try {
    const userId = req.user.id;
    let cart = await cartService.GetCart(userId);

    if (!cart) {
      return res.status(200).json({ message: "Cart is empty", cart: { items: [] } });
    }

    return res
      .status(200)
      .json({ message: "Cart Data Fetch Successfully", cart });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// remove single item from cart
module.exports.RemoveItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const productId = req.params.id;

    await cartService.RemoveSingleProduct({ userId, productId });

    // Return the updated cart with populated products
    const updatedCart = await cartService.GetCart(userId);

    return res
      .status(200)
      .json({ message: "Remove Item from Cart Successfully", cart: updatedCart || { items: [] } });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// Clear entire cart
module.exports.ClearCart = async (req, res) => {
  try {
    const userId = req.user.id;
    await cartModel.findOneAndUpdate({ userId }, { items: [] });
    return res.status(200).json({ message: "Cart cleared successfully", cart: { items: [] } });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
