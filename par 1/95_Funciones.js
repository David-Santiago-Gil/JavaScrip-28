/**
 * 95. Función de Búsqueda Binaria
 * Busca un objetivo en un array ORDENADO, retornando el índice o -1 si no se encuentra.
 */
function busquedaBinaria(arrOrdenado, objetivo) {
    let inicio = 0;
    let fin = arrOrdenado.length - 1;

    // El bucle continúa mientras el rango de búsqueda sea válido
    while (inicio <= fin) {
        // 1. Calcular el índice medio (mid)
        // Usamos Math.floor para asegurar que el índice sea un entero
        const medio = Math.floor((inicio + fin) / 2);
        const valorMedio = arrOrdenado[medio];

        // 2. Comparación
        if (valorMedio === objetivo) {
            return medio; // ¡Objetivo encontrado!
        } else if (valorMedio < objetivo) {
            // El objetivo está a la derecha, descartamos la mitad izquierda
            inicio = medio + 1;
        } else {
            // El objetivo está a la izquierda, descartamos la mitad derecha
            fin = medio - 1;
        }
    }

    return -1; // Objetivo no encontrado
}

// Para ejecutar:
const datosOrdenados = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
const target1 = 23;
const target2 = 50;

console.log(`\nDatos: [${datosOrdenados.join(", ")}]`);
console.log(`Buscando ${target1}: Índice ${busquedaBinaria(datosOrdenados, target1)}`); // Output: 5
console.log(`Buscando ${target2}: Índice ${busquedaBinaria(datosOrdenados, target2)}`); // Output: -1