const express = require('express');
const router = express.Router();
const dbConnection = require('../config/database'); // Importa la conexión a la base de datos

// RUTA PARA CREAR UN ANUNCIO (CREATE)
router.post('/anuncios', (req, res) => {
    const { id_anuncio, nombre, tipo, descripcion, precio, imagen } = req.body;
    const query = 'INSERT INTO anuncio (id_anuncio, nombre, tipo, descripcion, precio, imagen, borrado) VALUES (?, ?, ?, ?, ?, ?, ?)';
    // Por defecto, 'borrado' se establece en 0 (false) al crear un nuevo anuncio.
    dbConnection.query(query, [id_anuncio, nombre, tipo, descripcion, precio, imagen, 0], (err, result) => {
        if (err) {
            console.error('Error al crear el anuncio:', err);
            return res.status(500).json({ message: 'Error interno del servidor.' });
        }
        res.status(201).json({ message: 'Anuncio creado con éxito.', id: result.insertId });
    });
});

// RUTA PARA OBTENER TODOS LOS ANUNCIOS (READ)
router.get('/anuncios', (req, res) => {
    // Excluye los anuncios que tienen 'borrado' = 1
    const query = 'SELECT * FROM anuncio WHERE borrado = 0'; 
    dbConnection.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener los anuncios:', err);
            return res.status(500).json({ message: 'Error interno del servidor.' });
        }
        res.status(200).json(results);
    });
});

// RUTA PARA OBTENER UN ANUNCIO ESPECÍFICO (READ)
router.get('/anuncios/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM anuncio WHERE id_anuncio = ? AND borrado = 0';
    dbConnection.query(query, [id], (err, result) => {
        if (err) {
            console.error('Error al obtener el anuncio:', err);
            return res.status(500).json({ message: 'Error interno del servidor.' });
        }
        if (result.length === 0) {
            return res.status(404).json({ message: 'Anuncio no encontrado o eliminado.' });
        }
        res.status(200).json(result[0]);
    });
});

// RUTA PARA ACTUALIZAR UN ANUNCIO (UPDATE)
router.put('/anuncios/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, tipo, descripcion, precio, imagen } = req.body;
    const query = 'UPDATE anuncio SET nombre = ?, tipo = ?, descripcion = ?, precio = ?, imagen = ? WHERE id_anuncio = ?';
    dbConnection.query(query, [nombre, tipo, descripcion, precio, imagen, id], (err, result) => {
        if (err) {
            console.error('Error al actualizar el anuncio:', err);
            return res.status(500).json({ message: 'Error interno del servidor.' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Anuncio no encontrado para actualizar.' });
        }
        res.status(200).json({ message: 'Anuncio actualizado con éxito.' });
    });
});

// RUTA PARA ELIMINAR UN ANUNCIO (DELETE - Lógico)
router.delete('/anuncios/:id', (req, res) => {
    const { id } = req.params;
    // En lugar de eliminar, actualiza el campo 'borrado' a 1
    const query = 'UPDATE anuncio SET borrado = 1 WHERE id_anuncio = ?'; 
    dbConnection.query(query, [id], (err, result) => {
        if (err) {
            console.error('Error al eliminar el anuncio:', err);
            return res.status(500).json({ message: 'Error interno del servidor.' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Anuncio no encontrado para eliminar.' });
        }
        res.status(200).json({ message: 'Anuncio eliminado (borrado lógico) con éxito.' });
    });
});

module.exports = router;