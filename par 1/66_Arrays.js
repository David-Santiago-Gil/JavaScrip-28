/**
 * 66. Conteo de Frecuencia
 * Cuenta cuántas veces aparece un elemento específico en un array.
 */
function conteoFrecuencia() {
    // Array de ejemplo: Colores
    const colores = ["rojo", "azul", "verde", "rojo", "amarillo", "rojo", "azul"]; 
    
    // Elemento a buscar (pedimos al usuario)
    const elementoABuscar = prompt(`Array: [${colores.join(", ")}]\nIngresa el color cuya frecuencia quieres contar (ej: 'rojo'):`).toLowerCase();

    if (!elementoABuscar) {
        console.log("No ingresaste un color para buscar.");
        return;
    }
    
    let contador = 0;

    // Recorremos el array
    for (let i = 0; i < colores.length; i++) {
        // Comparamos el elemento actual con el elemento a buscar
        if (colores[i] === elementoABuscar) {
            contador++;
        }
    }

    console.log("--- Conteo de Frecuencia ---");
    console.log(`Elemento buscado: '${elementoABuscar}'`);
    console.log(`El elemento aparece ${contador} veces en el array.`);
}

// Para ejecutar:
// conteoFrecuencia();