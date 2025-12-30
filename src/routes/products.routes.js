import { Router } from "express";
import { isAuthenticated } from "../middlewares/authMiddleware.js";
import { getProducts, addProduct, editProduct, deleteProduct } from "../controllers/productController.js";

const router = Router();

router.use(isAuthenticated);

router.get("/productos", getProducts);
router.post("/productos/add", addProduct);
router.post("/productos/edit", editProduct);
router.delete("/productos/delete/:id", deleteProduct);

export default router;
