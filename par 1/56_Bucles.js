/**
 * 56. Máximo y Mínimo
 * Encuentra el número máximo y mínimo en una serie de N números.
 */
function maximoYMinimo() {
    const totalNumeros = parseInt(prompt("¿Cuántos números deseas ingresar para analizar?"));

    if (isNaN(totalNumeros) || totalNumeros <= 0) {
        console.log("Por favor, ingresa una cantidad válida y positiva.");
        return;
    }

    let maximo = -Infinity; // Inicializamos con el valor más pequeño posible
    let minimo = Infinity;  // Inicializamos con el valor más grande posible

    // El bucle for pide cada número
    for (let i = 1; i <= totalNumeros; i++) {
        const numero = parseFloat(prompt(`Ingresa el número ${i} de ${totalNumeros}:`));

        if (isNaN(numero)) {
            console.log(`[AVISO] El valor ingresado para el número ${i} no es válido. Se ignorará.`);
            continue;
        }

        // 1. Actualizar Máximo
        if (numero > maximo) {
            maximo = numero;
        }

        // 2. Actualizar Mínimo
        if (numero < minimo) {
            minimo = numero;
        }
    }

    console.log(`\n--- Resultados del Análisis ---`);
    console.log(`Total de números procesados: ${totalNumeros}`);
    
    // Verificamos si se procesó al menos un número válido
    if (maximo !== -Infinity && minimo !== Infinity) {
        console.log(`El número MÁXIMO encontrado es: ${maximo}`);
        console.log(`El número MÍNIMO encontrado es: ${minimo}`);
    } else {
        console.log("No se pudo realizar el análisis. No se ingresaron números válidos.");
    }
}

// Para ejecutar:
// maximoYMinimo();