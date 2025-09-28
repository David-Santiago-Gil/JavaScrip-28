/**
 * 94. Cifrado César
 * Cifra un texto desplazando cada letra un número de posiciones (clave).
 * NOTA: Funciona solo con el alfabeto inglés (A-Z, a-z).
 */
function cifradoCesar(texto, clave) {
    if (typeof clave !== 'number') {
        return "Error: La clave debe ser un número entero.";
    }
    
    // Aseguramos que la clave esté en el rango [0, 25]
    clave = clave % 26; 
    let resultado = "";

    // Iteramos sobre cada carácter del texto
    for (let i = 0; i < texto.length; i++) {
        let char = texto[i];
        let charCode = texto.charCodeAt(i);

        // A. Mayúsculas (código ASCII 65 a 90)
        if (charCode >= 65 && charCode <= 90) {
            // Aplicamos el desplazamiento, asegurando el 'wrap-around' (volver a A después de Z)
            let nuevoCode = ((charCode - 65 + clave) % 26) + 65;
            resultado += String.fromCharCode(nuevoCode);
        }
        // B. Minúsculas (código ASCII 97 a 122)
        else if (charCode >= 97 && charCode <= 122) {
            let nuevoCode = ((charCode - 97 + clave) % 26) + 97;
            resultado += String.fromCharCode(nuevoCode);
        }
        // C. Otros caracteres (números, espacios, símbolos) se mantienen igual
        else {
            resultado += char;
        }
    }

    return resultado;
}

// Para ejecutar:
const mensaje = "Hola Mundo, 2025!";
const clave = 3;
const cifrado = cifradoCesar(mensaje, clave);
console.log(`Mensaje Original: ${mensaje}`);
console.log(`Cifrado (Clave ${clave}): ${cifrado}`); // Output: Krod Pxqgr, 2025!

// Para descifrar, usamos una clave negativa o el complemento (26 - clave)
const descifrado = cifradoCesar(cifrado, 26 - clave);
console.log(`Descifrado: ${descifrado}`); // Output: Hola Mundo, 2025!