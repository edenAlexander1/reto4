// config/database.js
const mysql = require('mysql2');

const dbConnection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    // password: 'tu_contraseña',
    database: 'reto'
});

dbConnection.connect(error => {
    if (error) {
        console.error('Error al conectar con la base de datos: ' + error.stack);
        return;
    }
    console.log('Conexión exitosa a la base de datos con el ID: ' + dbConnection.threadId);
});

// Exporta la conexión para que otros archivos puedan usarla
module.exports = dbConnection;