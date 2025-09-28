/**
 * 27. Menú de Restaurante
 * Simula un menú con diferentes opciones y precios.
 */
function menuRestaurante() {
    const menu = `
--- MENÚ DEL DÍA ---
1. Pasta Carbonara ($12.50)
2. Salmón a la Plancha ($18.00)
3. Ensalada César ($9.75)
4. Sopa de Tomate ($5.00)
---------------------
Ingresa el número de tu elección:
    `;
    const opcion = parseInt(prompt(menu));

    let plato = "";
    let precio = 0;

    switch (opcion) {
        case 1:
            plato = "Pasta Carbonara";
            precio = 12.50;
            break;
        case 2:
            plato = "Salmón a la Plancha";
            precio = 18.00;
            break;
        case 3:
            plato = "Ensalada César";
            precio = 9.75;
            break;
        case 4:
            plato = "Sopa de Tomate";
            precio = 5.00;
            break;
        default:
            console.log("Opción no válida. Por favor, elige un número del 1 al 4.");
            return;
    }

    console.log(`Has seleccionado: ${plato}`);
    console.log(`El precio de tu plato es: $${precio.toFixed(2)}`);
    console.log("¡Gracias por tu pedido! Que lo disfrutes.");
}

// Para ejecutar:
// menuRestaurante();