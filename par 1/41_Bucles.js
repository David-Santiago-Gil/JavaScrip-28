/**
 * 41. Tabla de Multiplicar
 * Genera y muestra la tabla de multiplicar de un número N.
 */
function tablaDeMultiplicar() {
    const numero = parseInt(prompt("Ingresa el número para generar su tabla de multiplicar:"));

    if (isNaN(numero)) {
        console.log("Por favor, ingresa un número válido.");
        return;
    }

    console.log(`\n--- Tabla de Multiplicar del ${numero} ---`);

    // El bucle 'for' se ejecuta 10 veces (desde i=1 hasta i=10)
    for (let i = 1; i <= 10; i++) {
        const resultado = numero * i;
        console.log(`${numero} x ${i} = ${resultado}`);
    }
    console.log("----------------------------------");
}

// Para ejecutar:
// tablaDeMultiplicar();