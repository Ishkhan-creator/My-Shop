// routes/order.js

import express from "express";

import {
  CreateOrder,
  GetMyOrders,
  GetAllOrders,
  DeleteOrder,
} from "../controllers/orders.js";

import { protect } from "../middlewares/auth.js";

const router = express.Router();

// ================= CREATE ORDER =================

router.post("/createorder", protect, CreateOrder);

// ================= GET MY ORDERS =================

router.get("/myorders", protect, GetMyOrders);

// ================= GET ALL ORDERS =================

router.get("/allorders", GetAllOrders);


// ================= DELETE ORDER =================

router.delete("/deleteorder/:id", DeleteOrder);

export default router;