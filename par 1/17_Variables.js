/**
 * 17. MCD y MCM
 * Calcula el Máximo Común Divisor y Mínimo Común Múltiplo de dos números.
 */

// Función auxiliar para calcular el MCD (Algoritmo de Euclides)
function calcularMCD(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
        [a, b] = [b, a % b]; // Intercambio y módulo
    }
    return a;
}

function calcularMCDyMCM() {
    const num1 = parseInt(prompt("Ingresa el primer número entero (A):"));
    const num2 = parseInt(prompt("Ingresa el segundo número entero (B):"));

    if (isNaN(num1) || isNaN(num2)) {
        console.log("Por favor, ingresa números enteros válidos.");
        return;
    }

    const mcd = calcularMCD(num1, num2);
    
    // Fórmula para el MCM: (A * B) / MCD(A, B)
    // Usamos Math.abs() para asegurar que el resultado sea positivo.
    // Si MCD es 0 (solo si ambos son 0), el MCM también es 0.
    const mcm = mcd === 0 ? 0 : Math.abs(num1 * num2) / mcd;

    console.log(`Números: A=${num1}, B=${num2}`);
    console.log(`Máximo Común Divisor (MCD): ${mcd}`);
    console.log(`Mínimo Común Múltiplo (MCM): ${mcm}`);
}

// Para ejecutar:
// calcularMCDyMCM();