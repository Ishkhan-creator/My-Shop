import express from "express";

import {
    // Products
    createProduct,
    getProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct,

    // Users
    getUsers,
    getSingleUser,
    updateUser,
    deleteUser,

    // Reviews
    getReviews,
    getSingleReview,
    deleteReview
} from "../controllers/admin.js";
import upload from "../middlewares/upload.js";

const router = express.Router();


// ================= PRODUCTS =================

// Create Product
router.post(
  "/products",
  upload.single("image"),
  createProduct
);

// Get All Products
router.get("/products", getProducts);

// Get Single Product
router.get("/products/:id", getSingleProduct);

// Update Product
router.put(
  "/products/:id",
  upload.single("image"),
  updateProduct
);

// Delete Product
router.delete("/products/:id", deleteProduct);


// ================= USERS =================

// Get All Users
router.get("/users", getUsers);

// Get Single User
router.get("/users/:id", getSingleUser);

// Update User
router.put("/users/:id", updateUser);

// Delete User
router.delete("/users/:id", deleteUser);


// ================= REVIEWS =================

// Get All Reviews
router.get("/reviews", getReviews);

// Get Single Review
router.get("/reviews/:id", getSingleReview);

// Delete Review
router.delete("/reviews/:id", deleteReview);

export default router;