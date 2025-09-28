/**
 * 53. Dibujar un Triángulo
 * Dibuja un triángulo rectángulo de tamaño N con asteriscos.
 */
function dibujarTriangulo() {
    const n = parseInt(prompt("Ingresa el tamaño del lado del triángulo (N):"));

    if (isNaN(n) || n <= 0) {
        console.log("Por favor, ingresa un tamaño válido y positivo.");
        return;
    }

    console.log(`\n--- Triángulo de lado ${n} ---`);
    
    // Bucle externo: Controla las filas (desde 1 hasta N)
    for (let fila = 1; fila <= n; fila++) {
        let linea = "";
        
        // Bucle interno: Controla las columnas (asteriscos, el número de asteriscos es igual al número de fila)
        for (let columna = 1; columna <= fila; columna++) {
            linea += "* "; 
        }
        
        // Imprimimos la fila completa
        console.log(linea);
    }
    console.log("----------------------------");
}

// Para ejecutar:
// dibujarTriangulo();