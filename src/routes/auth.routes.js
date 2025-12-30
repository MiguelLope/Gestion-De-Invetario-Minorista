import { Router } from "express";
import { renderLogin, login, logout } from "../controllers/authController.js";

const router = Router();

router.get("/iniciarsesion", renderLogin);
router.post("/login", login);
router.get("/logout", logout);

export default router;
