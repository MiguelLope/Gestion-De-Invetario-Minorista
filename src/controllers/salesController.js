import db from "../db.js";

export const renderVenta = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM productos");
        if (Array.isArray(rows)) {
            res.render("venta", { productos: rows });
        } else {
            throw new Error("Datos no son un array");
        }
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al obtener productos para venta");
    }
};

export const processSale = async (req, res) => {
    const carrito = req.body.carrito;

    if (!carrito || carrito.length === 0) {
        return res.status(400).json({ message: "El carrito está vacío" });
    }

    let connection;

    try {
        // Obtener conexión para transacción
        connection = await db.getConnection();
        await connection.beginTransaction();

        for (let item of carrito) {
            const productoId = item.id;
            const cantidadVendida = item.cantidad;

            // Verificar stock (opcional pero recomendado antes de update)
            // Aunque SQL podría arrojar error si se configura unsigned integer y baja de 0

            // Actualiza stock
            await connection.query(
                "UPDATE productos SET stock = stock - ? WHERE id_producto = ?",
                [cantidadVendida, productoId]
            );

            // Registrar historial
            await connection.query(
                'INSERT INTO historial (producto, cantidad, t_movimiento, fecha) VALUES (?, ?, "Venta", NOW())',
                [productoId, cantidadVendida]
            );
        }

        await connection.commit();
        res.status(200).json({ message: "Venta realizada con éxito" });

    } catch (error) {
        console.error("Error en venta:", error);
        if (connection) await connection.rollback();
        res.status(500).json({ message: "Error al realizar la venta" });
    } finally {
        if (connection) connection.release();
    }
};
