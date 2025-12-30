import { Router } from "express";
import { isAuthenticated } from "../middlewares/authMiddleware.js";
import { renderVenta, processSale } from "../controllers/salesController.js";

const router = Router();

router.use(isAuthenticated);

router.get("/venta", renderVenta);
router.post("/venta/vender", processSale);

export default router;
