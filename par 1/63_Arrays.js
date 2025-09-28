/**
 * 63. Suma de Elementos de Array
 * Suma todos los elementos numéricos dentro de un array.
 */
function sumaArray() {
    // Array de ejemplo (podría ser llenado por el usuario, pero lo definimos fijo para la consola)
    const numeros = [10, 5, 20, 15, 30]; 
    
    let sumaTotal = 0; // Acumulador

    // Recorremos el array
    for (let i = 0; i < numeros.length; i++) {
        const elemento = numeros[i];
        
        // Es buena práctica asegurarse de que el elemento sea numérico
        if (typeof elemento === 'number' && !isNaN(elemento)) {
            sumaTotal += elemento;
        }
    }

    console.log("--- Suma de Elementos ---");
    console.log(`Array a sumar: [${numeros.join(", ")}]`);
    console.log(`La suma de sus elementos es: ${sumaTotal}`);
    
    // NOTA: La forma compacta y moderna en JS es:
    // const sumaCompacta = numeros.reduce((acumulador, valor) => acumulador + valor, 0);
}

// Para ejecutar:
// sumaArray();