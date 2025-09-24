// server.js
const express = require('express');
const registroRoutes = require('./routes/registro');
const dbConnection = require('./config/database'); // Importa la conexión desde el nuevo archivo
const anuncioRoutes = require('./routes/anuncio');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Define tus rutas.
app.get('/', (req, res) => {
    res.send('¡Servidor de backend funcionando!');
});

// Usa las rutas del módulo registroRoutes
app.use('/api', registroRoutes);
app.use('/api', anuncioRoutes);

// Inicia el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});