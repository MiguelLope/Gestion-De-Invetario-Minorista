import db from "../db.js";
import bcrypt from "bcrypt";

export const renderLogin = (req, res) => res.render("iniciarsesion");

export const login = async (req, res) => {
    const { username, password } = req.body;
    const sqlQuery = 'SELECT * FROM usuarios WHERE username = ?';

    try {
        const [results] = await db.query(sqlQuery, [username]);

        if (results.length > 0) {
            const user = results[0];
            const passwordMatch = await bcrypt.compare(password, user.password);

            if (passwordMatch) {
                req.session.user = {
                    id: user.id,
                    username: user.username,
                    id_rol: user.id_rol
                };
                return res.redirect('/');
            }
        }
        // Usuario no encontrado o contraseña incorrecta
        console.log("Credenciales incorrectas");
        res.redirect('/iniciarsesion');
    } catch (err) {
        console.error('Error en login:', err);
        res.status(500).send('Error en la base de datos');
    }
};

export const logout = (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error('Error al cerrar sesión:', err);
            return res.status(500).send('Error al cerrar la sesión');
        }
        res.redirect('/iniciarsesion');
    });
};
