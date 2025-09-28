/**
 * 4. Calculadora de Edad
 * Pide el año de nacimiento y calcula la edad actual.
 */
function calculadoraDeEdad() {
    const anioNacimiento = parseInt(prompt("Ingresa tu año de nacimiento (e.g., 1990):"));

    if (isNaN(anioNacimiento) || anioNacimiento < 1900) {
        console.log("Por favor, ingresa un año de nacimiento válido.");
        return;
    }

    // Obtenemos el año actual del objeto Date de JavaScript
    const anioActual = new Date().getFullYear();
    const edad = anioActual - anioNacimiento;

    console.log(`Si naciste en ${anioNacimiento}, tu edad actual es aproximadamente: ${edad} años.`);
}

// Para ejecutar:
// calculadoraDeEdad();