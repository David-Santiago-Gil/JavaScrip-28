/**
 * 90. Calculadora de Estadísticas
 * Función que calcula media, mediana y moda de un array de números.
 * Retorna un objeto con los tres valores estadísticos.
 */
function calcularEstadisticas(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        return { media: 0, mediana: 0, moda: "N/A", error: "Array vacío o inválido." };
    }

    // 1. Media (Promedio)
    const suma = arr.reduce((acc, val) => acc + val, 0);
    const media = suma / arr.length;

    // 2. Mediana
    const sortedArr = [...arr].sort((a, b) => a - b);
    const medio = Math.floor(sortedArr.length / 2);
    let mediana;
    
    if (sortedArr.length % 2 === 0) {
        // Par: Promedio de los dos elementos centrales
        mediana = (sortedArr[medio - 1] + sortedArr[medio]) / 2;
    } else {
        // Impar: Elemento central
        mediana = sortedArr[medio];
    }

    // 3. Moda (Valor más frecuente)
    const frecuencias = {};
    arr.forEach(val => {
        frecuencias[val] = (frecuencias[val] || 0) + 1;
    });

    let moda = [];
    let maxFrecuencia = 0;

    for (const key in frecuencias) {
        const frecuencia = frecuencias[key];
        if (frecuencia > maxFrecuencia) {
            maxFrecuencia = frecuencia;
            moda = [parseFloat(key)];
        } else if (frecuencia === maxFrecuencia && maxFrecuencia > 1) {
             moda.push(parseFloat(key));
        }
    }
    
    // Si no hay repeticiones (frecuencia máxima es 1), se considera que no hay moda.
    if (maxFrecuencia <= 1 && arr.length > 1) {
         moda = ["No hay moda"];
    }

    return {
        media: parseFloat(media.toFixed(2)),
        mediana: parseFloat(mediana.toFixed(2)),
        moda: moda.map(m => typeof m === 'number' ? m.toFixed(2) : m).join(", ")
    };
}

// Para ejecutar:
const datos = [10, 20, 30, 10, 40, 20, 10];
const stats = calcularEstadisticas(datos);
console.log(`Datos: [${datos.join(", ")}]`);
console.log(`Media: ${stats.media}, Mediana: ${stats.mediana}, Moda: ${stats.moda}`);
// Output: Media: 20.00, Mediana: 20.00, Moda: 10.00