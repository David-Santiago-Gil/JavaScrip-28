/**
 * 88. Función de Máximo en Array
 * Recibe un array de números y retorna el elemento con el valor más alto.
 */
function encontrarMaximoArray(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        return undefined; // Retorna 'undefined' si el array está vacío
    }

    // Inicializamos el máximo con el primer elemento del array
    let maximo = arr[0];

    // Iteramos desde el segundo elemento (índice 1)
    for (let i = 1; i < arr.length; i++) {
        const elemento = arr[i];
        
        // Comparamos si el elemento actual es mayor que el máximo actual
        if (elemento > maximo) {
            maximo = elemento;
        }
    }

    return maximo;
}

// Para ejecutar:
const temperaturas = [-5, 12, 35, 8, 40, 2];
const maxTemp = encontrarMaximoArray(temperaturas);
console.log(`El Array de temperaturas: [${temperaturas.join(", ")}]`);
console.log(`La temperatura MÁXIMA es: ${maxTemp}ºC`); // Output: 40