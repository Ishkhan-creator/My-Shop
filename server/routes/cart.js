// routes/cart.js

import express from "express";

import {
  AddToCart,
  GetCart,
  RemoveFromCart,
  UpdateCartQuantity,
  ClearCart,
} from "../controllers/cart.js";

import { protect } from "../middlewares/auth.js";

const router = express.Router();

// ADD TO CART
router.post("/addcart", protect, AddToCart);

// GET CART
router.get("/getcart", protect, GetCart);

// UPDATE QUANTITY
router.put("/updatecart/:id", protect, UpdateCartQuantity);

// REMOVE PRODUCT
router.delete("/removecart/:id", protect, RemoveFromCart);

// CLEAR CART
router.delete("/clearcart", protect, ClearCart);

export default router;