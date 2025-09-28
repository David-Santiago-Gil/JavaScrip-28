/**
 * 61. Inicialización e Impresión de Array
 * Crea un array de 5 elementos y los imprime.
 */
function imprimirArray() {
    // Inicialización del array con 5 elementos de diferentes tipos
    const miArray = [15, "Hola Mundo", true, 99.5, 'X']; 
    
    console.log("--- Array Inicializado ---");

    // Recorremos el array usando un bucle for tradicional
    for (let i = 0; i < miArray.length; i++) {
        // miArray.length devuelve el número de elementos (5)
        // Imprimimos el índice y el valor en esa posición
        console.log(`Índice [${i}]: ${miArray[i]}`);
    }
    
    // NOTA: La forma moderna de imprimir arrays en JS es con forEach o for...of:
    // miArray.forEach((elemento, indice) => console.log(`Índice [${indice}]: ${elemento}`));
}

// Para ejecutar:
// imprimirArray();