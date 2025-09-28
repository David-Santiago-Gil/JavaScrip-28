/**
 * 45. Cadena Invertida
 * Invierte el orden de los caracteres de una cadena de texto.
 */
function invertirCadena() {
    const original = prompt("Ingresa una palabra o frase para invertir:");
    
    if (!original) {
        console.log("No ingresaste ningún texto.");
        return;
    }

    let invertida = "";
    
    // Iteramos la cadena desde el último carácter hasta el primero (i >= 0)
    for (let i = original.length - 1; i >= 0; i--) {
        // Concatenamos el carácter actual a la nueva cadena 'invertida'
        invertida += original[i];
    }

    console.log(`Cadena Original: ${original}`);
    console.log(`Cadena Invertida: ${invertida}`);
    
    // NOTA: JavaScript tiene una forma más compacta (pero el ejercicio pide bucle):
    // const invertidaCompacta = original.split('').reverse().join('');
}

// Para ejecutar:
// invertirCadena();