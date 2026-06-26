import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import adminRouter from "./routes/admin.js";
import userRouter from "./routes/users.js";
import productRouter from "./routes/product.js";
import cartRouter from "./routes/cart.js"
import orderRouter from "./routes/orders.js"
import contactRouter from "./routes/contact.js"

dotenv.config();

const app = express();

// IMPORTANT
app.use(cors());

app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/admin", adminRouter);
app.use("/user", userRouter);
app.use("/product", productRouter);
app.use("/cart", cartRouter);
app.use("/checkout", orderRouter)
app.use("/contact", contactRouter)

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

  } catch (error) {
    console.error(
      "MongoDB connection failed:",
      error.message
    );

    process.exit(1);
  }
};

const PORT = process.env.PORT || 3001;

connectDB().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
});