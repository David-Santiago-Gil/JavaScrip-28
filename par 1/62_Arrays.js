/**
 * 62. Array de Números Pares
 * Crea un array solo con números pares en un rango.
 */
function arrayNumerosPares() {
    const arrayPares = []; // Array vacío para almacenar los pares

    // Iteramos desde 1 hasta 20
    for (let i = 1; i <= 20; i++) {
        // Verificamos si el número actual es par
        if (i % 2 === 0) {
            arrayPares.push(i); // Agrega el número par al final del array
        }
    }

    console.log("--- Array de Pares (1 a 20) ---");
    // Imprimimos el array resultante
    console.log(`El array contiene ${arrayPares.length} elementos:`);
    console.log(arrayPares.join(", "));
}

// Para ejecutar:
// arrayNumerosPares();