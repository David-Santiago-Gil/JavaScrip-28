/**
 * 78. Búsqueda de Máximo en Matriz
 * Encuentra el valor máximo y su posición dentro de una matriz.
 */
function maximoEnMatriz() {
    // Matriz de ejemplo
    const matriz = [
        [10, 5, 80],
        [4, 99, 12],
        [20, 30, 7]
    ];
    
    const FILAS = matriz.length;
    const COLUMNAS = matriz[0].length;
    
    let maximo = matriz[0][0]; // Inicializamos con el primer elemento
    let posFila = 0;
    let posColumna = 0;

    // Bucle externo para las filas
    for (let i = 0; i < FILAS; i++) {
        // Bucle interno para las columnas
        for (let j = 0; j < COLUMNAS; j++) {
            const valorActual = matriz[i][j];
            
            // Comparamos el valor actual con el máximo encontrado hasta ahora
            if (valorActual > maximo) {
                maximo = valorActual;
                posFila = i;
                posColumna = j;
            }
        }
    }

    console.log("--- Máximo en Matriz ---");
    matriz.forEach(fila => console.log(fila.join("\t")));
    console.log(`\nEl valor MÁXIMO encontrado es: ${maximo}`);
    // Recordar que el índice empieza en 0, por eso sumamos 1 para la posición
    console.log(`Se encuentra en la Fila ${posFila + 1}, Columna ${posColumna + 1} (Índice [${posFila}][${posColumna}]).`);
}

// Para ejecutar:
// maximoEnMatriz();