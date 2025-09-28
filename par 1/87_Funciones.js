/**
 * 87. Función de Promedio de Array
 * Recibe un array de números y retorna el promedio de sus elementos.
 */
function calcularPromedioArray(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        return 0; // Retorna 0 si el array es vacío o no es un array
    }

    let sumaTotal = 0;

    // Usamos for...of para iterar de manera simple sobre los valores del array
    for (const elemento of arr) {
        // Validación: Solo sumamos si es un número válido
        if (typeof elemento === 'number' && !isNaN(elemento)) {
            sumaTotal += elemento;
        }
    }
    
    // El promedio es la suma total dividida por la longitud del array
    const promedio = sumaTotal / arr.length;
    
    return promedio;
}

// Para ejecutar:
const notas1 = [75, 88, 92, 65, 100];
const prom1 = calcularPromedioArray(notas1);
console.log(`El promedio de [${notas1.join(", ")}] es: ${prom1.toFixed(2)}`); // Output: 84.00

const notas2 = [10, 20, 30, 40];
console.log(`El promedio es: ${calcularPromedioArray(notas2).toFixed(2)}`); // Output: 25.00