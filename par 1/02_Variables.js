/**
 * 2. Par o Impar
 * Determina si un número es par o impar.
 */
function parOImpar() {
    const numero = parseInt(prompt("Ingresa un número entero para verificar si es par o impar:"));

    if (isNaN(numero)) {
        console.log("Por favor, ingresa un número entero válido.");
        return;
    }

    // El operador módulo (%) devuelve el resto de la división.
    // Si el resto de dividir por 2 es 0, es par.
    if (numero % 2 === 0) {
        console.log(`El número ${numero} es PAR.`);
    } else {
        console.log(`El número ${numero} es IMPAR.`);
    }
}

// Para ejecutar:
// parOImpar();