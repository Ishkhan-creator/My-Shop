// controllers/cart.js

import Cart from "../models/cart.js";
import Product from "../models/product.js";


// =====================================================
// ADD TO CART
// =====================================================

export const AddToCart = async (req, res) => {
  try {

    const { productId } = req.body;

    // FIND PRODUCT
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // CHECK IF PRODUCT ALREADY EXISTS
    const existingProduct = await Cart.findOne({
      user: req.user._id,
      product: productId,
    });

    // IF EXISTS -> RETURN MESSAGE
    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Product already in cart",
      });
    }

    // CREATE CART ITEM
    const cart = await Cart.create({
      product: product._id,
      image: product.image,
      user: req.user._id,
      quantity: 1,
    });

    res.status(201).json({
      success: true,
      message: "Product added to cart",
      cart,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// GET CART
// =====================================================

export const GetCart = async (req, res) => {
  try {

    const cart = await Cart.find({
      user: req.user._id,
    }).populate("product");

    res.status(200).json({
      success: true,
      cart,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// UPDATE QUANTITY
// =====================================================

export const UpdateCartQuantity = async (req, res) => {
  try {

    const { quantity } = req.body;

    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found",
      });
    }

    cartItem.quantity = quantity;

    await cartItem.save();

    res.status(200).json({
      success: true,
      message: "Quantity updated",
      cart: cartItem,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// REMOVE FROM CART
// =====================================================

export const RemoveFromCart = async (req, res) => {
  try {

    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    await cartItem.deleteOne();

    res.status(200).json({
      success: true,
      message: "Product removed from cart",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// CLEAR CART
// =====================================================

export const ClearCart = async (req, res) => {
  try {

    await Cart.deleteMany({
      user: req.user._id,
    });

    res.status(200).json({
      success: true,
      message: "Cart cleared",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};