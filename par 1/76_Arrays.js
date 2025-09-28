/**
 * 76. Transpuesta de Matriz
 * Convierte las filas en columnas y las columnas en filas (transpuesta).
 */
function transpuestaDeMatriz() {
    // Matriz de ejemplo (3 filas x 2 columnas)
    const original = [
        [1, 2],
        [3, 4],
        [5, 6]
    ];
    
    const FILAS = original.length;       // 3
    const COLUMNAS = original[0].length; // 2
    
    // La matriz transpuesta será de 2 filas x 3 columnas
    let transpuesta = [];

    // Bucle externo (i): Filas de la matriz ORIGINAL (que serán COLUMNAS de la transpuesta)
    for (let i = 0; i < COLUMNAS; i++) {
        // Inicializamos la nueva fila de la matriz transpuesta
        transpuesta[i] = []; 
        
        // Bucle interno (j): Columnas de la matriz ORIGINAL (que serán FILAS de la transpuesta)
        for (let j = 0; j < FILAS; j++) {
            // La clave de la transposición: transpuesta[i][j] = original[j][i]
            transpuesta[i][j] = original[j][i];
        }
    }

    console.log("--- Transpuesta de Matriz (3x2 a 2x3) ---");
    console.log("Matriz Original:");
    original.forEach(fila => console.log(fila.join("\t")));
    console.log("\nMatriz Transpuesta:");
    transpuesta.forEach(fila => console.log(fila.join("\t")));
}

// Para ejecutar:
// transpuestaDeMatriz();