/**
 * 49. Conteo de Primos
 * Cuenta cuántos números primos hay en un rango de 1 a N.
 */

// Función auxiliar para verificar si un número es primo (tomada del Ejercicio 14)
function esPrimo(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function contarPrimosHastaN() {
    const n = parseInt(prompt("Ingresa el límite superior (N) para contar primos (ej: 100):"));

    if (isNaN(n) || n <= 1) {
        console.log("Por favor, ingresa un número entero mayor que 1.");
        return;
    }

    let contadorPrimos = 0;
    let listaPrimos = [];

    // Iteramos desde 2 (el primer número primo) hasta N
    for (let i = 2; i <= n; i++) {
        if (esPrimo(i)) {
            contadorPrimos++;
            listaPrimos.push(i);
        }
    }

    console.log(`\n--- Conteo de Primos hasta ${n} ---`);
    console.log(`Total de números primos encontrados: ${contadorPrimos}`);
    console.log(`Lista de primos: ${listaPrimos.join(", ")}`);
    console.log("----------------------------------");
}

// Para ejecutar:
// contarPrimosHastaN();