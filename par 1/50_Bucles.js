/**
 * 50. Conteo de Números
 * Cuenta cuántos números positivos, negativos y ceros hay en una serie.
 */
function conteoDeNumeros() {
    const totalNumeros = parseInt(prompt("¿Cuántos números deseas ingresar?"));

    if (isNaN(totalNumeros) || totalNumeros <= 0) {
        console.log("Por favor, ingresa un número total válido y positivo.");
        return;
    }

    let positivos = 0;
    let negativos = 0;
    let ceros = 0;

    // Iteramos el número de veces especificado por el usuario
    for (let i = 1; i <= totalNumeros; i++) {
        const numero = parseFloat(prompt(`Ingresa el número ${i} de ${totalNumeros}:`));

        if (isNaN(numero)) {
            console.log(`[AVISO] El valor ingresado para el número ${i} no es válido. Se ignorará.`);
            continue; // Salta al siguiente ciclo del bucle
        }

        if (numero > 0) {
            positivos++;
        } else if (numero < 0) {
            negativos++;
        } else {
            ceros++;
        }
    }

    console.log(`\n--- Resumen del Conteo ---`);
    console.log(`Números ingresados: ${totalNumeros}`);
    console.log(`Total de Positivos: ${positivos} ✅`);
    console.log(`Total de Negativos: ${negativos} ❌`);
    console.log(`Total de Ceros: ${ceros} 🟡`);
}

// Para ejecutar:
// conteoDeNumeros();