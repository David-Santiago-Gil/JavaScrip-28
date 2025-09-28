/**
 * 91. Conversor de Bases con Funciones
 * Convierte un número representado como cadena (numeroStr) entre bases.
 */
function convertirBases(numeroStr, baseOrigen, baseDestino) {
    baseOrigen = parseInt(baseOrigen);
    baseDestino = parseInt(baseDestino);

    if (isNaN(baseOrigen) || isNaN(baseDestino) || baseOrigen < 2 || baseDestino > 36) {
        return "Error: Bases no válidas (deben ser entre 2 y 36).";
    }

    // 1. Convertir el número original a base 10 (decimal)
    let decimal = parseInt(numeroStr, baseOrigen);

    if (isNaN(decimal)) {
        return "Error: El número no es válido para la base de origen.";
    }

    // 2. Convertir de base 10 a la base de destino
    // .toString(base) es un método nativo de JavaScript para esta conversión.
    const resultado = decimal.toString(baseDestino).toUpperCase();
    
    return resultado;
}

// Para ejecutar:
// 1. Binario (base 2) a Decimal (base 10)
const binario = "1010";
console.log(`Binario ${binario} en Decimal es: ${convertirBases(binario, 2, 10)}`); // Output: 10

// 2. Decimal (base 10) a Hexadecimal (base 16)
const decimal = "255";
console.log(`Decimal ${decimal} en Hexadecimal es: ${convertirBases(decimal, 10, 16)}`); // Output: FF