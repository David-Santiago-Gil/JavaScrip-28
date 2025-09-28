/**
 * 44. Conteo de Vocales
 * Cuenta cuántas vocales (a, e, i, o, u) hay en una cadena de texto dada.
 */
function contarVocales() {
    const texto = prompt("Ingresa una frase o palabra:").toLowerCase();
    
    if (!texto) {
        console.log("No ingresaste ningún texto.");
        return;
    }

    let contadorVocales = 0;
    
    // Convertimos la cadena a minúsculas para simplificar la comparación
    
    // Iteramos sobre cada carácter de la cadena
    for (let i = 0; i < texto.length; i++) {
        const caracter = texto[i];
        
        // Verificamos si el carácter es una vocal
        if (caracter === 'a' || caracter === 'e' || caracter === 'i' || caracter === 'o' || caracter === 'u') {
            contadorVocales++;
        }
    }

    console.log(`El texto ingresado es: "${texto}"`);
    console.log(`El número total de vocales es: ${contadorVocales}`);
}

// Para ejecutar:
// contarVocales();