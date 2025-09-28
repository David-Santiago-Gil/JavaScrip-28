/**
 * 15. Factorial
 * Calcula el factorial de un número (n!).
 */
function calcularFactorial() {
    const numero = parseInt(prompt("Ingresa un número entero no negativo (e.g., 5):"));

    if (isNaN(numero) || numero < 0) {
        console.log("Por favor, ingresa un número entero no negativo válido.");
        return;
    }

    if (numero === 0) {
        console.log("El factorial de 0 es: 1");
        return;
    }

    let factorial = 1;

    // Multiplicamos 'factorial' por todos los números desde 1 hasta 'numero'
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }

    console.log(`El factorial de ${numero} (${numero}!) es: ${factorial}`);
}

// Para ejecutar:
// calcularFactorial();