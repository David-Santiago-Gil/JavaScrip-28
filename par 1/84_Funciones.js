/**
 * 84. Función que Determina Par o Impar
 * Recibe un número y retorna si es "Par" o "Impar".
 */
function determinarParImpar(numero) {
    if (isNaN(numero)) {
        return "Error: Ingresa un número válido.";
    }

    // Usamos el operador módulo (%) para verificar si el residuo es 0
    if (numero % 2 === 0) {
        return "Par";
    } else {
        return "Impar";
    }
}

// Para ejecutar:
const num1 = 7;
console.log(`El número ${num1} es: ${determinarParImpar(num1)}`); // Output: Impar

const num2 = 12;
console.log(`El número ${num2} es: ${determinarParImpar(num2)}`); // Output: Par