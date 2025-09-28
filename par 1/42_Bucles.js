/**
 * 42. Suma de Números del 1 a N
 * Calcula la suma de todos los números desde 1 hasta N.
 */
function sumaHastaN() {
    const n = parseInt(prompt("Ingresa un número entero positivo (N) para calcular la suma hasta él:"));

    if (isNaN(n) || n <= 0) {
        console.log("Por favor, ingresa un número entero positivo.");
        return;
    }

    let sumaTotal = 0; // Acumulador

    // El bucle suma cada valor de 'i' a la variable 'sumaTotal'
    for (let i = 1; i <= n; i++) {
        sumaTotal += i;
    }
    
    // NOTA: La fórmula matemática rápida es n * (n + 1) / 2
    // La respuesta debe ser la misma, pero el ejercicio pide usar el bucle.

    console.log(`La suma de los números del 1 hasta ${n} es: ${sumaTotal}`);
}

// Para ejecutar:
// sumaHastaN();