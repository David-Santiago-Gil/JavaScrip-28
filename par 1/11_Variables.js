/**
 * 11. Calculadora de Descuento
 * Aplica un descuento porcentual a un precio.
 */
function calculadoraDescuento() {
    const precioOriginal = parseFloat(prompt("Ingresa el precio original del producto:"));
    const porcentajeDescuento = parseFloat(prompt("Ingresa el porcentaje de descuento a aplicar (e.g., 15 para 15%):"));

    if (isNaN(precioOriginal) || isNaN(porcentajeDescuento) || precioOriginal < 0 || porcentajeDescuento < 0) {
        console.log("Por favor, ingresa precios y porcentajes válidos.");
        return;
    }

    // Convertimos el porcentaje a decimal (ej: 15 / 100 = 0.15)
    const factorDescuento = porcentajeDescuento / 100;
    
    // Calculamos el monto del descuento
    const montoDescuento = precioOriginal * factorDescuento;
    
    // Calculamos el precio final
    const precioFinal = precioOriginal - montoDescuento;

    console.log("--- Resumen del Descuento ---");
    console.log(`Precio Original: $${precioOriginal.toFixed(2)}`);
    console.log(`Descuento aplicado: ${porcentajeDescuento}% ($${montoDescuento.toFixed(2)})`);
    console.log(`Precio Final a Pagar: $${precioFinal.toFixed(2)}`);
}

// Para ejecutar:
// calculadoraDescuento();