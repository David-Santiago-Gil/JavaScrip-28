/**
 * 25. Conversor de Unidades
 * Convierte entre diferentes unidades de medida (ej: Km a Millas).
 */
function conversorUnidades() {
    const opcion = prompt("¿Qué conversión deseas? (Escribe 'K' para Km a Millas, 'L' para Litros a Galones):").toUpperCase();
    
    switch (opcion) {
        case 'K': // Kilómetros a Millas (1 Km ≈ 0.621371 Millas)
            const km = parseFloat(prompt("Ingresa el valor en Kilómetros (Km):"));
            if (isNaN(km) || km < 0) return console.log("Valor de Km inválido.");
            
            const millas = km * 0.621371;
            console.log(`${km.toFixed(2)} Km es igual a ${millas.toFixed(2)} Millas.`);
            break;
            
        case 'L': // Litros a Galones (1 Litro ≈ 0.264172 Galones)
            const litros = parseFloat(prompt("Ingresa el valor en Litros:"));
            if (isNaN(litros) || litros < 0) return console.log("Valor de Litros inválido.");

            const galones = litros * 0.264172;
            console.log(`${litros.toFixed(2)} Litros es igual a ${galones.toFixed(2)} Galones (EE. UU. líquidos).`);
            break;

        default:
            console.log("Opción no válida. Por favor, elige K o L.");
            break;
    }
}

// Para ejecutar:
// conversorUnidades();