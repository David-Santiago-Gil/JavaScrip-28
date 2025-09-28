/**
 * 65. Promedio de Array
 * Calcula el promedio de todos los elementos numéricos en un array.
 */
function promedioArray() {
    const notas = [75, 88, 92, 65, 100, 78]; 
    
    let sumaTotal = 0;
    
    // Usamos el bucle for para sumar todos los elementos
    for (let i = 0; i < notas.length; i++) {
        sumaTotal += notas[i];
    }
    
    // Calculamos el promedio: Suma / Cantidad de elementos
    const promedio = notas.length > 0 ? sumaTotal / notas.length : 0;

    console.log("--- Cálculo de Promedio ---");
    console.log(`Notas: [${notas.join(", ")}]`);
    console.log(`Suma total: ${sumaTotal}`);
    console.log(`Cantidad de notas: ${notas.length}`);
    console.log(`El promedio es: ${promedio.toFixed(2)}`);
}

// Para ejecutar:
// promedioArray();