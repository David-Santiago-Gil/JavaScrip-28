/**
 * 75. Multiplicación de Matrices
 * Multiplica dos matrices (C = A x B).
 */
function multiplicarMatrices() {
    // Matriz A (2 filas, 3 columnas)
    const A = [
        [1, 2, 3], 
        [4, 5, 6]  
    ];
    
    // Matriz B (3 filas, 2 columnas)
    const B = [
        [7, 8],
        [9, 10],
        [11, 12]
    ];
    
    // Dimensiones:
    const M = A.length;       // Filas de A (2)
    const N = B.length;       // Filas de B / Columnas de A (3)
    const P = B[0].length;    // Columnas de B (2)
    
    // Resultado C será M x P (2x2)
    let C = [];

    // Verificación de compatibilidad (columnas de A deben ser iguales a filas de B)
    if (A[0].length !== N) {
        console.log("Error: Las matrices no son compatibles para la multiplicación (columnas de A != filas de B).");
        return;
    }

    // Bucle 1 (i): Filas de la matriz resultado C
    for (let i = 0; i < M; i++) {
        C[i] = []; // Inicializamos la fila i de C
        
        // Bucle 2 (j): Columnas de la matriz resultado C
        for (let j = 0; j < P; j++) {
            let sumaProducto = 0;
            
            // Bucle 3 (k): Itera sobre las columnas de A (o filas de B) para el cálculo del producto escalar
            for (let k = 0; k < N; k++) {
                // Producto escalar: suma (A[i][k] * B[k][j])
                sumaProducto += A[i][k] * B[k][j];
            }
            C[i][j] = sumaProducto;
        }
    }

    console.log("--- Multiplicación de Matrices (2x3) x (3x2) = (2x2) ---");
    console.log("Matriz Resultado (C):");
    C.forEach(fila => console.log(fila.join("\t")));
}

// Para ejecutar:
// multiplicarMatrices();