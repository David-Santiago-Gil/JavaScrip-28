/**
 * 51. Dibujar un Cuadrado
 * Dibuja un cuadrado de N x N con asteriscos en la consola.
 */
function dibujarCuadrado() {
    const n = parseInt(prompt("Ingresa el tamaño del lado del cuadrado (N):"));

    if (isNaN(n) || n <= 0) {
        console.log("Por favor, ingresa un tamaño válido y positivo.");
        return;
    }

    console.log(`\n--- Cuadrado de ${n}x${n} ---`);
    
    // Bucle externo: Controla las filas
    for (let fila = 1; fila <= n; fila++) {
        let linea = "";
        
        // Bucle interno: Controla las columnas (asteriscos por fila)
        for (let columna = 1; columna <= n; columna++) {
            linea += "* "; // Añadimos un asterisco y un espacio
        }
        
        // Imprimimos la fila completa
        console.log(linea);
    }
    console.log("----------------------------");
}

// Para ejecutar:
// dibujarCuadrado();