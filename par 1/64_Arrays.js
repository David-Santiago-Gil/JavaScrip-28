/**
 * 64. Máximo y Mínimo en Array
 * Encuentra el número mayor y menor dentro de un array de números.
 */
function maximoMinimoArray() {
    // Array de ejemplo
    const numeros = [8, 15, 3, 22, 1, 9, 30]; 
    
    // Inicializamos las variables con el primer elemento del array
    let maximo = numeros[0];
    let minimo = numeros[0];

    // Iteramos desde el segundo elemento (índice 1)
    for (let i = 1; i < numeros.length; i++) {
        const elemento = numeros[i];
        
        // Comparamos para encontrar el máximo
        if (elemento > maximo) {
            maximo = elemento;
        }
        
        // Comparamos para encontrar el mínimo
        if (elemento < minimo) {
            minimo = elemento;
        }
    }

    console.log("--- Máximo y Mínimo ---");
    console.log(`Array: [${numeros.join(", ")}]`);
    console.log(`El valor MÁXIMO es: ${maximo} 🎉`);
    console.log(`El valor MÍNIMO es: ${minimo} 📉`);
    
    // NOTA: La forma compacta en JS es Math.max(...numeros) y Math.min(...numeros).
}

// Para ejecutar:
// maximoMinimoArray();