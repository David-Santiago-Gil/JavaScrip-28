/**
 * 71. Concatenar Arrays
 * Combina dos arrays en uno solo.
 */
function concatenarArrays() {
    const array1 = [1, 2, 3];
    const array2 = [4, 5, 6]; 
    
    console.log("--- Concatenación de Arrays ---");
    console.log(`Array 1: [${array1.join(", ")}]`);
    console.log(`Array 2: [${array2.join(", ")}]`);

    // Usamos el moderno operador "spread" (...) para combinar los arrays de forma inmutable
    const arrayCombinado = [...array1, ...array2, 7, 8];
    
    // También se podría usar el método nativo `concat`:
    // const arrayCombinadoLegacy = array1.concat(array2, [7, 8]);
    
    console.log(`Array Combinado: [${arrayCombinado.join(", ")}]`);
    console.log(`Longitud del nuevo array: ${arrayCombinado.length}`);
}

// Para ejecutar:
// concatenarArrays();