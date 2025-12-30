import db from "../db.js";
import bcrypt from "bcrypt";

export const getUsers = async (req, res) => {
    try {
        // NO seleccionamos la contraseña por seguridad en la vista principal
        const sqlQuery = 'SELECT username, email, nombre_usuario, id_rol FROM usuarios';
        const [users] = await db.query(sqlQuery);

        res.render('personal', {
            users,
            userRole: req.session.user.id_rol
        });
    } catch (err) {
        console.error('Error al obtener el personal:', err);
        res.status(500).send('Error al obtener el personal');
    }
};

export const deleteUser = async (req, res) => {
    const { username } = req.params;
    try {
        const sqlQuery = 'DELETE FROM usuarios WHERE username = ?';
        await db.query(sqlQuery, [username]);
        res.status(200).send('Usuario eliminado');
    } catch (err) {
        console.error('Error al eliminar el usuario:', err);
        res.status(500).send('Error al eliminar el usuario');
    }
};

// Se mantiene para renderizar el modal o página dedicada si existiera, 
// aunque el modal actual usa JS para cargar datos. 
// Dejamos esta ruta por si se usa acceso directo.
export const renderEditUser = async (req, res) => {
    const { username } = req.params;
    try {
        const sqlQuery = 'SELECT username, email, nombre_usuario FROM usuarios WHERE username = ?';
        const [results] = await db.query(sqlQuery, [username]);

        if (results.length > 0) {
            res.render('editarUsuario', { user: results[0] });
        } else {
            res.status(404).send('Usuario no encontrado');
        }
    } catch (err) {
        console.error('Error al obtener datos:', err);
        res.status(500).send('Error en base de datos');
    }
};

export const updateUser = async (req, res) => {
    const { username } = req.params;
    const { email, password } = req.body;

    try {
        let sqlQuery;
        let params;

        if (password && password.trim() !== "") {
            const hashedPassword = await bcrypt.hash(password, 10);
            sqlQuery = 'UPDATE usuarios SET email = ?, password = ? WHERE username = ?';
            params = [email, hashedPassword, username];
        } else {
            sqlQuery = 'UPDATE usuarios SET email = ? WHERE username = ?';
            params = [email, username];
        }

        await db.query(sqlQuery, params);
        res.status(200).send('Usuario actualizado');
    } catch (err) {
        console.error('Error al editar usuario:', err);
        res.status(500).send('Error al actualizar usuario');
    }
};
