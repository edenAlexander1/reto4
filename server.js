// Importa las librerías necesarias
const express = require('express');
const mysql = require('mysql2');

// Crea una instancia de la aplicación Express
const app = express();
const PORT = 3000; // Define el puerto del servidor

// Configura la conexión a la base de datos MySQL
const dbConnection = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Reemplaza con tu usuario de MySQL
    //password: 'tu_contraseña',  Reemplaza con tu contraseña de MySQL
    database: 'mi_aplicacion' // Reemplaza con el nombre de tu base de datos del Reto #1
});

// Muestra el estado de la conexión en la consola
dbConnection.connect(error => {
    if (error) {
        console.error('Error al conectar con la base de datos: ' + error.stack);
        return;
    }
    console.log('Conexión exitosa a la base de datos con el ID: ' + dbConnection.threadId);
});

// Define una ruta básica para probar que el servidor funciona
app.get('/', (req, res) => {
    res.send('¡Servidor de backend funcionando!');
});

// Inicia el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});