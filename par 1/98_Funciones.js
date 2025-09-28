/**
 * 98. Generador de Reportes
 * Genera un reporte formateado y calcula un total a partir de un array de objetos.
 */
function generarReporte(datos) {
    if (!Array.isArray(datos) || datos.length === 0) {
        return "ERROR: No hay datos para generar el reporte.";
    }
    
    let reporte = "============== REPORTE DE VENTAS ==============\n";
    reporte += " | Producto        | Cantidad | Precio U. | Total Item |\n";
    reporte += " ===============================================\n";

    let granTotal = 0;

    datos.forEach((item, index) => {
        const totalItem = item.cantidad * item.precio;
        granTotal += totalItem;

        // Formato para que quede alineado (simple simulación con padEnd)
        const productoNombre = item.producto.padEnd(15);
        const cantidadStr = String(item.cantidad).padStart(8);
        const precioStr = `$${item.precio.toFixed(2)}`.padStart(10);
        const totalStr = `$${totalItem.toFixed(2)}`.padStart(10);
        
        reporte += ` | ${productoNombre} |${cantidadStr} |${precioStr} |${totalStr} |\n`;
    });

    reporte += " ===============================================\n";
    reporte += ` | GRAN TOTAL:                                 | $${granTotal.toFixed(2)} |\n`;
    reporte += " ===============================================\n";

    return reporte;
}

// Para ejecutar:
const datosVentas = [
    { producto: "Laptop", cantidad: 2, precio: 1200.50 },
    { producto: "Monitor 24", cantidad: 5, precio: 199.99 },
    { producto: "Teclado RGB", cantidad: 10, precio: 45.00 }
];

console.log(generarReporte(datosVentas));