/**
 * 13. Suma de Dígitos
 * Calcula la suma de los dígitos de un número.
 */
function sumaDeDigitos() {
    let numeroStr = prompt("Ingresa un número entero (e.g., 456):");
    
    // Convertimos a string y aseguramos que sea positivo para la iteración.
    let numeroAbs = Math.abs(parseInt(numeroStr));
    
    if (isNaN(numeroAbs)) {
        console.log("Por favor, ingresa un número entero válido.");
        return;
    }
    
    // Convertimos el número absoluto a string para poder iterar sobre sus dígitos
    let digitosStr = String(numeroAbs);
    let suma = 0;

    // Iteramos sobre cada carácter (dígito) de la cadena
    for (let i = 0; i < digitosStr.length; i++) {
        // Convertimos el carácter de nuevo a número y lo sumamos
        suma += parseInt(digitosStr[i]);
    }

    console.log(`El número ingresado es: ${numeroStr}`);
    console.log(`La suma de sus dígitos es: ${suma}`);
}

// Para ejecutar:
// sumaDeDigitos();