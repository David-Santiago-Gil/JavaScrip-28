/**
 * 9. Número Positivo/Negativo
 * Determina si un número es positivo, negativo o cero.
 */
function clasificarNumero() {
    const numero = parseFloat(prompt("Ingresa un número (positivo, negativo o cero):"));
    
    if (isNaN(numero)) {
        console.log("Por favor, ingresa un valor numérico válido.");
        return;
    }

    if (numero > 0) {
        console.log(`El número ${numero} es POSITIVO.`);
    } else if (numero < 0) {
        console.log(`El número ${numero} es NEGATIVO.`);
    } else { // Si no es mayor ni menor que cero, es cero
        console.log(`El número ${numero} es CERO.`);
    }
}

// Para ejecutar:
// clasificarNumero();