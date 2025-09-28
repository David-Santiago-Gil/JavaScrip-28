/**
 * 73. Suma de Matrices
 * Suma dos matrices (arrays bidimensionales) del mismo tamaño.
 */
function sumarMatrices() {
    // Definimos dos matrices de 3x3 como ejemplo
    const matrizA = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ];
    
    const matrizB = [
        [9, 8, 7],
        [6, 5, 4],
        [3, 2, 1]
    ];
    
    const FILAS = matrizA.length;
    const COLUMNAS = matrizA[0].length;
    
    // Inicializamos la matriz resultado
    let matrizResultado = [];
    
    // Verificación de tamaño (simplificada: asumimos que son cuadradas y del mismo tamaño)
    if (FILAS !== matrizB.length || COLUMNAS !== matrizB[0].length) {
        console.log("Error: Las matrices deben tener el mismo tamaño para sumarse.");
        return;
    }

    // Bucle externo para las filas
    for (let i = 0; i < FILAS; i++) {
        matrizResultado[i] = []; // Inicializamos la fila de la matriz resultado
        
        // Bucle interno para las columnas
        for (let j = 0; j < COLUMNAS; j++) {
            // Sumamos los elementos correspondientes de A y B
            matrizResultado[i][j] = matrizA[i][j] + matrizB[i][j];
        }
    }

    console.log("--- Suma de Matrices 3x3 ---");
    console.log("Matriz A:");
    matrizA.forEach(fila => console.log(fila.join("\t")));
    console.log("Matriz B:");
    matrizB.forEach(fila => console.log(fila.join("\t")));
    console.log("\nMatriz Resultado (A + B):");
    matrizResultado.forEach(fila => console.log(fila.join("\t"))); 
}

// Para ejecutar:
// sumarMatrices();