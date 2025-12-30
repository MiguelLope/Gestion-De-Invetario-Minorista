import db from "../db.js";

export const getHistory = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT h.id, p.nombre AS producto, h.cantidad, h.t_movimiento, h.fecha, " +
            "CASE " +
            "WHEN h.t_movimiento = 'Venta' THEN h.cantidad * p.precio_unitario " +
            "WHEN h.t_movimiento = 'Compra' THEN h.cantidad * p.costo_unitario " +
            "ELSE 0 " +
            "END AS total " +
            "FROM historial h " +
            "JOIN productos p ON h.producto = p.id_producto;"
        );

        if (Array.isArray(rows)) {
            res.render("historiales", { historial: rows });
        } else {
            throw new Error("Datos no son un array");
        }
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al obtener el historial");
    }
};

export const filterHistory = async (req, res) => {
    const { movement, dateFrom, dateTo, search } = req.query;

    let query = "SELECT h.id, p.nombre AS producto, h.cantidad, h.t_movimiento, h.fecha," +
        "CASE" +
        "WHEN h.t_movimiento = 'Venta' THEN h.cantidad * p.precio_unitario" +
        "WHEN h.t_movimiento = 'Compra' THEN h.cantidad * p.costo_unitario" +
        "ELSE 0 " +
        "END AS total " +
        "FROM historial h " +
        "JOIN productos p ON h.producto = p.id_producto " +
        "WHERE 1=1";

    const queryParams = [];

    if (movement) {
        query += " AND h.t_movimiento = ?";
        queryParams.push(movement);
    }

    if (dateFrom) {
        query += " AND h.fecha >= ?";
        queryParams.push(dateFrom);
    }

    if (dateTo) {
        query += " AND h.fecha <= ?";
        queryParams.push(dateTo);
    }

    if (search) {
        query += " AND p.nombre LIKE ?";
        queryParams.push(`%${search}%`);
    }

    try {
        const [rows] = await db.query(query, queryParams);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al filtrar el historial");
    }
};
