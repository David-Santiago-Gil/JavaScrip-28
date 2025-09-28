/**
 * 74. Array Filtrado
 * Filtra un array para quedarse solo con los elementos que cumplen una condición.
 */
function filtrarArray() {
    const numeros = [5, 12, 3, 25, 8, 11, 40, 7]; 
    const condicion = 10;
    
    let arrayFiltrado = []; // Array donde guardaremos los resultados
    
    // Recorremos el array original
    for (let i = 0; i < numeros.length; i++) {
        const elemento = numeros[i];
        
        // Comprobamos la condición: ¿Es el elemento mayor que 10?
        if (elemento > condicion) {
            arrayFiltrado.push(elemento); // Si cumple, lo agregamos al nuevo array
        }
    }

    console.log("--- Array Filtrado ---");
    console.log(`Array Original: [${numeros.join(", ")}]`);
    console.log(`Condición: Mayor a ${condicion}`);
    console.log(`Array Filtrado: [${arrayFiltrado.join(", ")}]`);
    
    // NOTA: La forma moderna en JS es: 
    // const filtradoModerno = numeros.filter(num => num > 10);
}

// Para ejecutar:
// filtrarArray();