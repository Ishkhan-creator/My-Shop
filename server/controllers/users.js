import Product from "../models/product.js";
import User from "../models/user.js";
import Review from "../models/review.js";

// Get All Products
export const GetProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            success: true,
            count: products.length,
            products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Single Product
export const GetSingleProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


// Generate JWT
const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        {
            expiresIn: "30d"
        }
    );
};



// ================= REGISTER =================

export const Register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // Generate token
        const token = generateToken(user._id);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// ================= LOGIN =================

export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate token
        const token = generateToken(user._id);

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const ViewProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id)
            .select("-password");

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const UpdateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        user.name = name || user.name;
        user.email = email || user.email;

        await user.save();

        res.status(200).json({
            success: true,
            message: "Profile updated",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const VerifyEmail = async (req, res) => {
    try {
        const { token } = req.params;

        const user = await User.findOne({
            verifyToken: token
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid verification token"
            });
        }

        user.isVerified = true;
        user.verifyToken = undefined;

        await user.save();

        res.status(200).json({
            success: true,
            message: "Email verified successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// ======================================================
// POST REVIEW
// ======================================================

export const PostRewies = async (req, res) => {
    try {
        const { product, rating, comment } = req.body;

        // Validate fields
        if (!product || !rating) {
            return res.status(400).json({
                success: false,
                message: "Product and rating are required"
            });
        }

        // Check product exists
        const existingProduct = await Product.findById(product);

        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Check already reviewed
        const alreadyReviewed = await Review.findOne({
            user: req.user._id,
            product
        });

        if (alreadyReviewed) {
            return res.status(400).json({
                success: false,
                message: "You already reviewed this product"
            });
        }

        // Create review
        const review = await Review.create({
            user: req.user._id,
            product,
            rating,
            comment
        });

        // Populate user info
        const populatedReview = await Review.findById(review._id)
            .populate("user", "name email")
            .populate("product", "name");

        res.status(201).json({
            success: true,
            message: "Review posted successfully",
            review: populatedReview
        });

    } catch (error) {

        // Duplicate review protection
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "You already reviewed this product"
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
