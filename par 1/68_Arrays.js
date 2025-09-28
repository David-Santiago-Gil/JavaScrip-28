/**
 * 68. Array Invertido
 * Invierte el orden de los elementos de un array.
 */
function invertirArray() {
    const elementos = ["A", "B", "C", "D", "E", "F"]; 
    
    console.log("--- Array Invertido ---");
    console.log(`Array Original: [${elementos.join(", ")}]`);
    
    // NOTA: Podemos hacerlo con un bucle, pero la forma más eficiente y legible en JS
    // es usando el método nativo `reverse()`.
    
    // Si queremos hacerlo manualmente con un bucle for (sin modificar el original):
    let arrayInvertido = [];
    for (let i = elementos.length - 1; i >= 0; i--) {
        arrayInvertido.push(elementos[i]);
    }
    
    console.log(`Array Invertido (con bucle): [${arrayInvertido.join(", ")}]`);
    
    // O si modificamos el original (con método nativo):
    // elementos.reverse();
    // console.log(`Array Invertido (nativo): [${elementos.join(", ")}]`);
}

// Para ejecutar:
// invertirArray();