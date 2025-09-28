/**
 * 58. Serie Geométrica
 * Genera los primeros N términos de una serie geométrica.
 */
function serieGeometrica() {
    const n = parseInt(prompt("¿Cuántos términos (N) deseas generar?"));
    const inicio = parseFloat(prompt("Ingresa el término inicial de la serie:"));
    const razon = parseFloat(prompt("Ingresa la razón común (r) entre términos:"));

    if (isNaN(n) || n <= 0 || isNaN(inicio) || isNaN(razon)) {
        console.log("Por favor, ingresa valores numéricos válidos.");
        return;
    }
    
    // Caso especial: Razón 0, la serie es (inicio, 0, 0, 0...)
    if (razon === 0) {
        console.log(`Serie generada: ${inicio}, ${Array(n - 1).fill(0).join(", ")}`);
        return;
    }

    let terminos = [];
    let terminoActual = inicio;

    // El bucle for genera cada término
    for (let i = 0; i < n; i++) {
        terminos.push(terminoActual.toFixed(2)); // Agregamos el término actual
        terminoActual *= razon;                  // Calculamos el siguiente término multiplicando por la razón
    }

    console.log(`\n--- Serie Geométrica ---`);
    console.log(`Término inicial: ${inicio.toFixed(2)}, Razón: ${razon.toFixed(2)}`);
    console.log(`Serie generada (${n} términos): ${terminos.join(", ")}`);
}

// Para ejecutar:
// serieGeometrica();