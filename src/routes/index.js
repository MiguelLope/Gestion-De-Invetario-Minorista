import { Router } from "express";

import authRoutes from "./auth.routes.js";
import userRoutes from "./users.routes.js";
import productRoutes from "./products.routes.js";
import historyRoutes from "./history.routes.js";
import salesRoutes from "./sales.routes.js";

const router = Router();

router.get("/", (req, res) => {
  // Redirigir a login si no hay sesión, o renderizar index si la hay
  // Usamos el middleware en las rutas protegidas, pero la raíz puede ser especial
  // Originalmente: router.get("/", isAuthenticated, (req, res) => res.render("index"));
  // Pero 'isAuthenticated' no está importado aquí.
  // Podemos importarlo o dejar que index sea pública?
  // El original lo protegía.

  // Importamos dinámicamente o usamos lógica en controlador? 
  // Mejor redirigir a una ruta protegida o usar el middleware si lo importamos.
  // Pero para simplificar, si el usuario va a '/', chequeamos sesión aquí.
  if (req.session.user) {
    res.render("index");
  } else {
    res.redirect("/iniciarsesion");
  }
});

router.use(authRoutes);
router.use(userRoutes);
router.use(productRoutes);
router.use(historyRoutes);
router.use(salesRoutes);

export default router;
