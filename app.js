const conexion = require('./conexion');

console.log("================ SISTEMA MERCADOS LOREN ================");


const nuevoProducto = { nombre: 'Arroz Roa 1kg', precio: 4500.00, stock: 50 };
conexion.query('INSERT INTO productos SET ?', nuevoProducto, (err, res) => {
    if (err) throw err;
    console.log(`✅ Producto agregado exitosamente con ID: ${res.insertId}`);
    const idInsertado = res.insertId;

    
    conexion.query('SELECT * FROM productos', (err, filas) => {
        if (err) throw err;
        console.log('--- LISTA DE PRODUCTOS DE MERCADOS LOREN ---');
        console.table(filas);

       
        const cambio = { nombre: 'Arroz Roa 1kg (Oferta)', precio: 4200.00, stock: 60 };
        conexion.query('UPDATE productos SET ? WHERE id = ?', [cambio, idInsertado], (err) => {
            if (err) throw err;
            console.log(`\n🔄 Producto con ID ${idInsertado} actualizado correctamente.`);

            
            conexion.query('DELETE FROM productos WHERE id = ?', [idInsertado], (err) => {
                if (err) throw err;
                console.log(`\n🗑️ Producto con ID ${idInsertado} eliminado correctamente.`);

               
                conexion.query('SELECT * FROM productos', (err, filasFinales) => {
                    if (err) throw err;
                    console.log('--- ESTADO FINAL DE LA BASE DE DATOS ---');
                    console.table(filasFinales);

                   
                    conexion.end();
                });
            });
        });
    });
});