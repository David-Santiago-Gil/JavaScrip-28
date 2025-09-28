/**
 * 29. Sistema de Descuentos
 * Aplica descuentos diferentes según categoría de cliente.
 */
function sistemaDescuentos() {
    const montoCompra = parseFloat(prompt("Ingresa el monto total de la compra:"));
    const categoriaCliente = prompt("Ingresa la categoría de cliente ('N' Normal, 'P' Premium, 'V' VIP):").toUpperCase();

    if (isNaN(montoCompra) || montoCompra < 0) {
        console.log("Monto de compra inválido.");
        return;
    }

    let porcentajeDescuento = 0;
    let nombreCategoria = "";

    // Usamos switch para asignar el descuento
    switch (categoriaCliente) {
        case 'V':
            porcentajeDescuento = 0.20; // 20% de descuento para VIP
            nombreCategoria = "VIP";
            break;
        case 'P':
            porcentajeDescuento = 0.10; // 10% de descuento para Premium
            nombreCategoria = "Premium";
            break;
        case 'N':
            porcentajeDescuento = 0.00; // 0% de descuento para Normal
            nombreCategoria = "Normal";
            break;
        default:
            console.log("Categoría de cliente no reconocida. No se aplica descuento.");
            nombreCategoria = "No Definida";
            break;
    }

    const descuentoAplicado = montoCompra * porcentajeDescuento;
    const montoFinal = montoCompra - descuentoAplicado;

    console.log("--- Resumen de la Compra ---");
    console.log(`Categoría de Cliente: ${nombreCategoria}`);
    console.log(`Monto Original: $${montoCompra.toFixed(2)}`);
    console.log(`Descuento (${(porcentajeDescuento * 100).toFixed(0)}%): $${descuentoAplicado.toFixed(2)}`);
    console.log(`Total a Pagar: $${montoFinal.toFixed(2)}`);
}

// Para ejecutar:
// sistemaDescuentos();