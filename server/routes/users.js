import express from "express";

import {
    GetProducts,
    GetSingleProduct,
    Register,
    Login,
    ViewProfile,
    UpdateProfile,
    VerifyEmail,
    PostRewies
} from "../controllers/users.js";

import { protect } from "../middlewares/auth.js";

const router = express.Router();

// Products
router.get("/product", GetProducts);
router.get("/products/:id", GetSingleProduct);

// Users
router.post("/register", Register);
router.post("/login", Login);

router.get("/viewprofile", protect, ViewProfile);
router.put("/updateprofile", protect, UpdateProfile);

router.post("/veryfyemail", VerifyEmail);

// Reviews
router.post("/postrewiew/:id", protect, PostRewies);

export default router;