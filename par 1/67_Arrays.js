/**
 * 67. Ordenar Array
 * Ordena un array de números de forma ascendente.
 */
function ordenarArray() {
    const numeros = [50, 10, 30, 80, 20, 60, 40]; 
    
    console.log("--- Ordenar Array ---");
    console.log(`Array Original: [${numeros.join(", ")}]`);

    // El método sort() en JavaScript por defecto ordena alfabéticamente.
    // Para ordenar números correctamente, necesitamos pasar una función de comparación: (a, b) => a - b.
    numeros.sort((a, b) => a - b); 

    console.log(`Array Ordenado (Ascendente): [${numeros.join(", ")}]`);
    
    // Para descendente, se usaría: numeros.sort((a, b) => b - a);
}

// Para ejecutar:
// ordenarArray();