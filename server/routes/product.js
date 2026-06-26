import express from "express";
import {
  CreateProduct,
  GetProducts,
  GetSingleProduct,
  UpdateProduct,
  DeleteProduct,
  SearchProducts
} from "../controllers/product.js";

import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.post("/createproduct", protect, CreateProduct);

router.get("/getproduct", GetProducts);

router.get("/getproducts/:id", GetSingleProduct);

// ⭐ SEARCH ROUTE
router.get("/search", SearchProducts);

router.put("/updproducts/:id", protect, UpdateProduct);

router.delete("/delproducts/:id", protect, DeleteProduct);

export default router;