/**
 * 52. Gráfico de Barras Simple
 * Genera un gráfico de barras horizontal simple con asteriscos.
 */
function graficoDeBarras() {
    const entrada = prompt("Ingresa una lista de números separados por comas (ej: 5, 2, 8, 4):");

    if (!entrada) {
        console.log("No ingresaste ningún número.");
        return;
    }

    // Convertimos la cadena de entrada a un array de números
    const numeros = entrada.split(',')
                           .map(s => parseInt(s.trim()))
                           .filter(n => !isNaN(n) && n >= 0); // Filtramos solo números positivos válidos

    if (numeros.length === 0) {
        console.log("No se encontraron números válidos para el gráfico.");
        return;
    }
    
    console.log(`\n--- Gráfico de Barras ---`);

    // Iteramos sobre cada número en la lista
    for (let i = 0; i < numeros.length; i++) {
        const valor = numeros[i];
        let barra = "";
        
        // Bucle interno: Crea la barra repitiendo el carácter
        for (let j = 0; j < valor; j++) {
            barra += "█"; // Usamos un carácter de bloque para mejor visualización
        }
        
        // Imprimimos el índice, el valor y la barra
        console.log(`[${i + 1}] (${valor}): ${barra}`);
    }
    console.log("-------------------------");
}

// Para ejecutar:
// graficoDeBarras();