/**
 * 80. Array Escalonado (Jagged Array)
 * Crea y recorre un array donde cada "fila" tiene un tamaño diferente.
 */
function arrayEscalonado() {
    // Definición de un array escalonado (cada sub-array tiene diferente longitud)
    const escalonado = [
        [1, 2, 3],           // Fila 0 (Longitud 3)
        [4, 5],              // Fila 1 (Longitud 2)
        [6, 7, 8, 9],        // Fila 2 (Longitud 4)
        [10]                 // Fila 3 (Longitud 1)
    ];
    
    console.log("--- Array Escalonado ---");

    // Bucle externo: Recorre las filas
    for (let i = 0; i < escalonado.length; i++) {
        const fila = escalonado[i];
        let lineaImpresa = `Fila ${i} (Longitud ${fila.length}): `;
        
        // Bucle interno: Recorre las columnas de la fila actual
        // La clave es usar la longitud de la fila actual (`fila.length`), NO de la anterior.
        for (let j = 0; j < fila.length; j++) {
            lineaImpresa += fila[j] + " ";
        }
        
        console.log(lineaImpresa.trim());
    }
}

// Para ejecutar:
// arrayEscalonado();