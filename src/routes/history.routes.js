import { Router } from "express";
import { isAuthenticated } from "../middlewares/authMiddleware.js";
import { getHistory, filterHistory } from "../controllers/historyController.js";

const router = Router();

router.use(isAuthenticated);

router.get("/historiales", getHistory);
router.get("/historiales/filtrar", filterHistory);

export default router;
