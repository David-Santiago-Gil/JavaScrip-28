/**
 * 16. Secuencia Fibonacci
 * Genera los primeros n números de Fibonacci.
 */
function secuenciaFibonacci() {
    const n = parseInt(prompt("Ingresa cuántos números de Fibonacci quieres generar:"));

    if (isNaN(n) || n <= 0) {
        console.log("Por favor, ingresa un número entero positivo válido.");
        return;
    }

    if (n === 1) {
        console.log("Secuencia Fibonacci (1 número): 0");
        return;
    }

    let a = 0; // Primer número
    let b = 1; // Segundo número
    let resultado = "0, 1";

    // Iniciamos el bucle desde el tercer número (i=2)
    for (let i = 2; i < n; i++) {
        const siguiente = a + b;
        resultado += `, ${siguiente}`;
        
        // Actualizamos los valores para la siguiente iteración
        a = b;
        b = siguiente;
    }

    console.log(`Secuencia Fibonacci (${n} números): ${resultado}`);
}

// Para ejecutar:
// secuenciaFibonacci();