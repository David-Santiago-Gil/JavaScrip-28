/**
 * 72. Array Bidimensional (Matriz)
 * Inicializa y recorre una matriz (3x3).
 */
function matrizBidimensional() {
    const FILAS = 3;
    const COLUMNAS = 3;
    let contador = 1;
    
    // 1. Inicializar la matriz como un array de arrays vacío
    let matriz = [];

    // Bucle externo: Itera sobre las filas
    for (let i = 0; i < FILAS; i++) {
        // Inicializa el array de la fila actual
        matriz[i] = []; 
        
        // Bucle interno: Itera sobre las columnas de la fila
        for (let j = 0; j < COLUMNAS; j++) {
            // Asigna un valor a la posición [i][j]
            matriz[i][j] = contador++;
        }
    }

    console.log("--- Matriz Bidimensional (3x3) ---");
    
    // 2. Recorrer e imprimir el contenido
    for (let i = 0; i < FILAS; i++) {
        let filaImpresa = "";
        for (let j = 0; j < COLUMNAS; j++) {
            // Añadimos el valor de la celda, asegurando espacio para formato
            filaImpresa += `| ${matriz[i][j]} `;
        }
        console.log(filaImpresa + "|");
        // Para visualización:
        if (i < FILAS - 1) console.log("-----------------"); 
    }
}

// Para ejecutar:
// matrizBidimensional();