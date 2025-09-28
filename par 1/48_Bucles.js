/**
 * 48. Número Invertido
 * Invierte el orden de los dígitos de un número.
 */
function numeroInvertido() {
    let numeroStr = prompt("Ingresa un número entero positivo:");

    // Aseguramos que solo trabajamos con dígitos (ignoramos signos por simplicidad)
    let numeroAbsStr = String(Math.abs(parseInt(numeroStr)));
    
    if (isNaN(parseInt(numeroAbsStr))) {
        console.log("Por favor, ingresa un número entero válido.");
        return;
    }

    let invertidoStr = "";

    // Iteramos la cadena de dígitos desde el final hasta el principio
    for (let i = numeroAbsStr.length - 1; i >= 0; i--) {
        invertidoStr += numeroAbsStr[i];
    }
    
    // Convertimos la cadena invertida de nuevo a número (si es necesario)
    const numeroFinal = parseInt(invertidoStr);

    console.log(`Número Original: ${numeroStr}`);
    console.log(`Número Invertido: ${numeroFinal}`);
    
    // NOTA: Para implementar esto matemáticamente (sin convertir a string),
    // se usaría un bucle `while` para obtener el último dígito con el operador módulo (%).
}

// Para ejecutar:
// numeroInvertido();