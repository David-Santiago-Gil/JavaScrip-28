/**
 * 86. Función de Factorial
 * Recibe un número N y calcula su factorial (N!).
 */
function calcularFactorial(n) {
    // 1. Validaciones básicas
    if (isNaN(n) || n < 0) {
        return "Error: El número debe ser entero y no negativo.";
    }
    if (n === 0 || n === 1) {
        return 1; // 0! = 1 y 1! = 1
    }

    let resultado = 1;

    // 2. Bucle para calcular N * (N-1) * ... * 1
    for (let i = 2; i <= n; i++) {
        resultado *= i;
    }

    return resultado;
}

// Para ejecutar:
const numFac1 = 5; // 5! = 5 * 4 * 3 * 2 * 1 = 120
console.log(`El factorial de ${numFac1} es: ${calcularFactorial(numFac1)}`); // Output: 120

const numFac2 = 7; // 7! = 5040
console.log(`El factorial de ${numFac2} es: ${calcularFactorial(numFac2)}`); // Output: 5040