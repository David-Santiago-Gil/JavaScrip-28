/**
 * 59. Promedio de Pares
 * Calcula el promedio solo de los números pares en una serie de N números.
 */
function promedioDePares() {
    const totalNumeros = parseInt(prompt("¿Cuántos números deseas ingresar?"));

    if (isNaN(totalNumeros) || totalNumeros <= 0) {
        console.log("Por favor, ingresa una cantidad válida y positiva.");
        return;
    }

    let sumaPares = 0;
    let contadorPares = 0;
    let numerosPares = [];

    // Bucle for para procesar la entrada
    for (let i = 1; i <= totalNumeros; i++) {
        const numero = parseInt(prompt(`Ingresa el número ${i} de ${totalNumeros}:`));

        if (isNaN(numero)) {
            console.log(`[AVISO] El valor ingresado para el número ${i} no es un entero válido. Se ignorará.`);
            continue;
        }

        // Verificamos si el número es par
        if (numero % 2 === 0) {
            sumaPares += numero;
            contadorPares++;
            numerosPares.push(numero);
        }
    }

    console.log(`\n--- Resultado del Promedio de Pares ---`);
    console.log(`Números pares encontrados: ${contadorPares} (${numerosPares.join(", ")})`);

    if (contadorPares > 0) {
        const promedio = sumaPares / contadorPares;
        console.log(`Suma de los pares: ${sumaPares}`);
        console.log(`Promedio de los números pares: ${promedio.toFixed(2)}`);
    } else {
        console.log("No se ingresaron números pares válidos. El promedio es 0.");
    }
}

// Para ejecutar:
// promedioDePares();