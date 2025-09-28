/**
 * 69. Eliminar Duplicados
 * Crea un nuevo array eliminando elementos duplicados del original.
 */
function eliminarDuplicados() {
    const conDuplicados = [1, 5, 2, 5, 8, 1, 3, 2, 9, 3]; 
    
    console.log("--- Eliminar Duplicados ---");
    console.log(`Array Original: [${conDuplicados.join(", ")}]`);

    // Solución 1 (Moderna y sencilla)
    // El objeto Set solo permite valores únicos. Al convertir el array a Set y de vuelta a Array, se eliminan los duplicados.
    const sinDuplicadosSet = [...new Set(conDuplicados)];
    
    // Solución 2 (Usando un bucle for y un array auxiliar)
    let sinDuplicadosBucle = [];
    for (let i = 0; i < conDuplicados.length; i++) {
        const elemento = conDuplicados[i];
        
        // Verificamos si el elemento NO existe ya en el nuevo array
        if (sinDuplicadosBucle.indexOf(elemento) === -1) {
             sinDuplicadosBucle.push(elemento);
        }
    }


    console.log(`Array sin Duplicados: [${sinDuplicadosSet.join(", ")}]`);
    
    // NOTA: Para propósitos de aprendizaje, se suele pedir la Solución 2 para practicar la lógica de bucles.
}

// Para ejecutar:
// eliminarDuplicados();