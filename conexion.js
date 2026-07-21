const mysql = require('mysql2');

const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'mercados_loren' 
});

conexion.connect((err) => {
    if (err) {
        console.error('❌ Error al conectar a la base de datos:', err.message);
        return;
    }
    console.log('✅ Conexión exitosa a la base de datos mercados_loren');
});

module.exports = conexion;