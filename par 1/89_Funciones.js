/**
 * 89. Función de Búsqueda de Índice
 * Recibe un array y un elemento, y retorna el índice del elemento o -1 si no lo encuentra.
 */
function buscarIndice(arr, elementoBuscado) {
    if (!Array.isArray(arr)) {
        return -1;
    }
    
    // Recorremos el array
    for (let i = 0; i < arr.length; i++) {
        // Comparamos el elemento actual con el buscado
        if (arr[i] === elementoBuscado) {
            return i; // Devolvemos el índice y terminamos la función inmediatamente
        }
    }
    
    // Si el bucle termina sin encontrar el elemento, devolvemos -1
    return -1;
}

// Para ejecutar:
const frutas = ["manzana", "banana", "kiwi", "fresa"];
const elemento1 = "kiwi";
const indice1 = buscarIndice(frutas, elemento1);
console.log(`'${elemento1}' se encuentra en el índice: ${indice1}`); // Output: 2

const elemento2 = "uva";
const indice2 = buscarIndice(frutas, elemento2);
console.log(`'${elemento2}' se encuentra en el índice: ${indice2}`); // Output: -1