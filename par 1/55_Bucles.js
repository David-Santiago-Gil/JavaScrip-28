/**
 * 55. Suma de Pares e Impares
 * Suma por separado los números pares y los impares en un rango de 1 a N.
 */
function sumaParesEImpares() {
    const n = parseInt(prompt("Ingresa el límite superior (N):"));

    if (isNaN(n) || n <= 0) {
        console.log("Por favor, ingresa un número entero positivo.");
        return;
    }

    let sumaPares = 0;
    let sumaImpares = 0;

    // Iteramos sobre todos los números desde 1 hasta N
    for (let i = 1; i <= n; i++) {
        // Usamos el operador módulo para determinar si es par (resto 0) o impar (resto 1)
        if (i % 2 === 0) {
            sumaPares += i;
        } else {
            sumaImpares += i;
        }
    }

    console.log(`\n--- Suma en el Rango de 1 a ${n} ---`);
    console.log(`Suma de números PARES: ${sumaPares}`);
    console.log(`Suma de números IMPARES: ${sumaImpares}`);
    console.log(`Suma Total (Pares + Impares): ${sumaPares + sumaImpares}`);
}

// Para ejecutar:
// sumaParesEImpares();