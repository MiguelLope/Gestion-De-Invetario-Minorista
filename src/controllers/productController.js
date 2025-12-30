import db from "../db.js";

export const getProducts = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM productos");
        if (Array.isArray(rows)) {
            res.render("productos", { productos: rows });
        } else {
            throw new Error("Datos no son un array");
        }
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al obtener productos");
    }
};

export const addProduct = async (req, res) => {
    const { productName, productDescription, productCost, productPrice, productStock } = req.body;
    try {
        const [result] = await db.query(
            "INSERT INTO productos (nombre, descripcion, costo_unitario, precio_unitario, stock) VALUES (?, ?, ?, ?, ?)",
            [productName, productDescription, productCost, productPrice, productStock]
        );

        const insertId = result.insertId;
        await db.query(
            "INSERT INTO historial (producto, cantidad, t_movimiento, fecha) VALUES (?, ?, 'Compra', NOW())",
            [insertId, productStock]
        );

        res.redirect("/productos");
    } catch (error) {
        console.error("Error al agregar producto:", error);
        res.status(500).send({ success: false, message: "Error al agregar producto" });
    }
};

export const editProduct = async (req, res) => {
    const {
        editProductId, editProductName, editProductDescription,
        editProductCost, editProductPrice, editProductStock
    } = req.body;

    try {
        // Obtener stock actual
        const [productoActual] = await db.query("SELECT stock FROM productos WHERE id_producto = ?", [editProductId]);
        const stockAnterior = productoActual[0].stock;
        const diferenciaStock = editProductStock - stockAnterior;

        // Actualizar producto
        await db.query(
            "UPDATE productos SET nombre = ?, descripcion = ?, costo_unitario = ?, precio_unitario = ?, stock = ? WHERE id_producto = ?;",
            [editProductName, editProductDescription, editProductCost, editProductPrice, editProductStock, editProductId]
        );

        // Registrar historial si hubo cambio
        let tipoMovimiento = null;
        if (diferenciaStock > 0) tipoMovimiento = "Edicion-Alta";
        else if (diferenciaStock < 0) tipoMovimiento = "Edicion-Baja";

        if (tipoMovimiento !== null) {
            await db.query(
                "INSERT INTO historial (producto, cantidad, t_movimiento, fecha) VALUES (?, ?, ?, NOW())",
                [editProductId, Math.abs(diferenciaStock), tipoMovimiento]
            );
        }

        res.redirect("/productos");
    } catch (error) {
        console.error("Error al editar producto:", error);
        res.status(500).send({ success: false, message: "Error al editar producto" });
    }
};

export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const sql = "DELETE FROM productos WHERE id_producto = ?";
        const [result] = await db.query(sql, [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Producto no encontrado" });
        }
        res.json({ success: true, message: "Producto eliminado exitosamente" });
    } catch (err) {
        console.error("Error al eliminar producto:", err);
        res.status(500).json({ success: false, message: "Error al eliminar el producto" });
    }
};
