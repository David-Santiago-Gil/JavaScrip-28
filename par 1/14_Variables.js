/**
 * 14. Número Primo
 * Verifica si un número es primo.
 */
function esNumeroPrimo() {
    const numero = parseInt(prompt("Ingresa un número entero para verificar si es primo (e.g., 7):"));

    if (isNaN(numero) || numero <= 1) {
        // Los números menores o iguales a 1 no son primos por definición.
        console.log("Por favor, ingresa un entero mayor que 1.");
        return;
    }
    
    let esPrimo = true;

    // Solo necesitamos verificar la divisibilidad hasta la raíz cuadrada del número.
    // Si no es divisible por ningún número entre 2 y su raíz, es primo.
    for (let i = 2; i <= Math.sqrt(numero); i++) {
        if (numero % i === 0) {
            esPrimo = false;
            break; // Salimos del bucle tan pronto como encontramos un divisor
        }
    }

    if (esPrimo) {
        console.log(`✅ El número ${numero} ES un número primo.`);
    } else {
        console.log(`❌ El número ${numero} NO es un número primo.`);
    }
}

// Para ejecutar:
// esNumeroPrimo();