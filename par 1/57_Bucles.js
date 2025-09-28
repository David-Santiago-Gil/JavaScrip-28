/**
 * 57. Serie Aritmética
 * Genera los primeros N términos de una serie aritmética.
 */
function serieAritmetica() {
    const n = parseInt(prompt("¿Cuántos términos (N) deseas generar?"));
    const inicio = parseFloat(prompt("Ingresa el término inicial de la serie:"));
    const diferencia = parseFloat(prompt("Ingresa la diferencia común (d) entre términos:"));

    if (isNaN(n) || n <= 0 || isNaN(inicio) || isNaN(diferencia)) {
        console.log("Por favor, ingresa valores numéricos válidos.");
        return;
    }

    let terminos = [];
    let terminoActual = inicio;

    // El bucle for genera cada término
    for (let i = 0; i < n; i++) {
        terminos.push(terminoActual.toFixed(2)); // Agregamos el término actual
        terminoActual += diferencia;            // Calculamos el siguiente término sumando la diferencia
    }

    console.log(`\n--- Serie Aritmética ---`);
    console.log(`Término inicial: ${inicio.toFixed(2)}, Diferencia: ${diferencia.toFixed(2)}`);
    console.log(`Serie generada (${n} términos): ${terminos.join(", ")}`);
}

// Para ejecutar:
// serieAritmetica();