/**
 * 47. Potencia de un Número
 * Calcula x elevado a la potencia y (x^y) sin usar Math.pow().
 */
function calcularPotencia() {
    const base = parseFloat(prompt("Ingresa la base (x):"));
    const exponente = parseInt(prompt("Ingresa el exponente (y):"));

    if (isNaN(base) || isNaN(exponente)) {
        console.log("Por favor, ingresa números válidos.");
        return;
    }

    // Caso especial: Exponente es 0 (x^0 = 1)
    if (exponente === 0) {
        console.log(`${base}^${exponente} = 1`);
        return;
    }

    let resultado = 1;

    // Caso especial: Exponente negativo (1 / x^|y|)
    const absExponente = Math.abs(exponente);
    
    // Multiplicamos la base por sí misma 'absExponente' veces
    for (let i = 0; i < absExponente; i++) {
        resultado *= base;
    }
    
    // Si el exponente original era negativo, invertimos el resultado
    if (exponente < 0) {
        resultado = 1 / resultado;
    }

    console.log(`El resultado de ${base}^${exponente} es: ${resultado.toFixed(4)}`);
}

// Para ejecutar:
// calcularPotencia();