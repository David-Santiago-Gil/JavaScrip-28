/**
 * 43. Números Pares
 * Muestra todos los números pares que existen entre 1 y N.
 */
function numerosPares() {
    const n = parseInt(prompt("Ingresa un número entero positivo (N):"));

    if (isNaN(n) || n <= 0) {
        console.log("Por favor, ingresa un número entero positivo.");
        return;
    }

    let paresEncontrados = [];

    console.log(`\n--- Números Pares entre 1 y ${n} ---`);

    // Opción 1: Iterar todos y verificar con módulo (%)
    /*
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) {
            paresEncontrados.push(i);
        }
    }
    */
    
    // Opción 2: Optimizar y solo iterar en pasos de 2 (empezando desde 2)
    const inicio = 2; // El primer par es 2
    for (let i = inicio; i <= n; i += 2) {
        paresEncontrados.push(i);
    }
    
    if (paresEncontrados.length > 0) {
        console.log(paresEncontrados.join(", "));
    } else {
        console.log("No se encontraron números pares en ese rango.");
    }
    console.log("----------------------------------");
}

// Para ejecutar:
// numerosPares();
