import { Router } from "express";
import { isAuthenticated } from "../middlewares/authMiddleware.js";
import { getUsers, deleteUser, renderEditUser, updateUser } from "../controllers/userController.js";

const router = Router();

// Todas las rutas de usuarios requieren autenticación
router.use(isAuthenticated);

router.get('/personal', getUsers);
router.delete('/eliminar/:username', deleteUser);
router.get('/editar/:username', renderEditUser);
router.put('/editar/:username', updateUser);

export default router;
