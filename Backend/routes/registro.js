// routes/registro.js
const express = require('express');
const router = express.Router();
const dbConnection = require('../config/database'); // Importa la conexión desde el archivo de configuración

// Ruta POST para el login
router.post('/login', (req, res) => {
    // ... (El resto de tu código de login, que ya es correcto) ...

    const { User_name, contraseña } = req.body;

    const query = 'SELECT * FROM anunciante WHERE User_name = ? AND contraseña = ?';

    dbConnection.query(query, [User_name, contraseña], (err, results) => {
        if (err) {
            console.error('Error en la consulta de login:', err);
            return res.status(500).send('Error interno del servidor.');
        }

        if (results.length > 0) {
            res.status(200).json({ message: 'Login exitoso', user: results[0] });
        } else {
            res.status(401).json({ message: 'Usuario o contraseña incorrectos.' });
        }
    });
});

module.exports = router;