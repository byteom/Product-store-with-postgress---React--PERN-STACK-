import express from "express";
import { getAllProducts, createProduct } from "../controllers/productController.js";

const router = express.Router();



router.get('/getAllProducts', getAllProducts);
router.post('/createProduct', createProduct);


export default router;