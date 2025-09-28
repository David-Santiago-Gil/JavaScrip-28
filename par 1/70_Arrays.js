/**
 * 70. Búsqueda en Array
 * Encuentra el índice de un elemento específico.
 */
function buscarElemento() {
    const nombres = ["Ana", "Beto", "Carlos", "Diana", "Elena", "Fernando"];
    
    // Elemento a buscar (pedimos al usuario)
    const elementoABuscar = prompt(`Array: [${nombres.join(", ")}]\nIngresa el nombre que deseas buscar:`).trim();

    if (!elementoABuscar) {
        console.log("No ingresaste un nombre para buscar.");
        return;
    }
    
    let indiceEncontrado = -1; // -1 se usa para indicar que no se encontró

    // Usamos un bucle for para buscar
    for (let i = 0; i < nombres.length; i++) {
        if (nombres[i] === elementoABuscar) {
            indiceEncontrado = i;
            break; // Detenemos el bucle tan pronto como encontramos el elemento
        }
    }

    console.log("--- Resultado de la Búsqueda ---");
    if (indiceEncontrado !== -1) {
        console.log(`✅ ¡Encontrado! '${elementoABuscar}' se encuentra en el índice [${indiceEncontrado}].`);
    } else {
        console.log(`❌ No encontrado. El elemento '${elementoABuscar}' no está en el array.`);
    }
    
    // NOTA: La forma nativa más simple en JS es: nombres.indexOf(elementoABuscar)
}

// Para ejecutar:
// buscarElemento();