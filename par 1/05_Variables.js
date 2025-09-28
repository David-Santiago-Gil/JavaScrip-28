/**
 * 5. Conversor de Temperatura
 * Convierte de Celsius a Fahrenheit y de Fahrenheit a Celsius.
 */
function conversorDeTemperatura() {
    const opcion = prompt("¿Qué conversión deseas hacer? (Escribe 'C' para C->F o 'F' para F->C)").toUpperCase();
    
    if (opcion !== 'C' && opcion !== 'F') {
        console.log("Opción no válida. Por favor, escribe 'C' o 'F'.");
        return;
    }

    const temp = parseFloat(prompt("Ingresa la temperatura a convertir:"));
    
    if (isNaN(temp)) {
        console.log("Por favor, ingresa una temperatura válida.");
        return;
    }

    let resultado;

    if (opcion === 'C') {
        // Fórmula Celsius a Fahrenheit: (C * 9/5) + 32
        resultado = (temp * 9/5) + 32;
        console.log(`${temp}°C es igual a ${resultado.toFixed(2)}°F.`);
    } else { // opcion === 'F'
        // Fórmula Fahrenheit a Celsius: (F - 32) * 5/9
        resultado = (temp - 32) * 5/9;
        console.log(`${temp}°F es igual a ${resultado.toFixed(2)}°C.`);
    }
}

// Para ejecutar:
// conversorDeTemperatura();