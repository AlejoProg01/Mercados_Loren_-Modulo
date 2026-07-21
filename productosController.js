// Módulo de Gestión de Productos - Mercados Loren
const conexion = require('./conexion');


function insertarProducto(nombre, precio, stock) {
    const sql = 'INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)';
    conexion.query(sql, [nombre, precio, stock], (err, result) => {
        if (err) {
            console.error('Error al insertar producto:', err.message);
            return;
        }
        console.log(`✅ Producto agregado exitosamente con ID: ${result.insertId}`);
    });
}


function consultarProductos() {
    const sql = 'SELECT * FROM productos';
    conexion.query(sql, (err, resultados) => {
        if (err) {
            console.error('Error al consultar productos:', err.message);
            return;
        }
        console.log('--- LISTA DE PRODUCTOS DE MERCADOS LOREN ---');
        console.table(resultados);
    });
}


function actualizarProducto(id, nuevoNombre, nuevoPrecio, nuevoStock) {
    const sql = 'UPDATE productos SET nombre = ?, precio = ?, stock = ? WHERE id = ?';
    conexion.query(sql, [nuevoNombre, nuevoPrecio, nuevoStock, id], (err, result) => {
        if (err) {
            console.error('Error al actualizar producto:', err.message);
            return;
        }
        console.log(`🔄 Producto con ID ${id} actualizado correctamente.`);
    });
}


function eliminarProducto(id) {
    const sql = 'DELETE FROM productos WHERE id = ?';
    conexion.query(sql, [id], (err, result) => {
        if (err) {
            console.error('Error al eliminar producto:', err.message);
            return;
        }
        console.log(`🗑️ Producto con ID ${id} eliminado de la base de datos.`);
    });
}


module.exports = {
    insertarProducto,
    consultarProductos,
    actualizarProducto,
    eliminarProducto
};