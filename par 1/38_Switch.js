/**
 * 38. Conversor de Binario a Decimal
 * Convierte un número binario (string) a su equivalente decimal.
 */
function binarioADecimal() {
    const binarioStr = prompt("Ingresa el número binario (solo 0s y 1s):");

    // Validar que la cadena solo contenga 0 y 1
    if (!/^[01]+$/.test(binarioStr)) {
        console.log("Error: Por favor, ingresa un número binario válido (solo 0 y 1).");
        return;
    }

    // JavaScript tiene una función nativa para esto: parseInt(string, base)
    const decimal = parseInt(binarioStr, 2);

    console.log(`El binario ${binarioStr} es igual al decimal: ${decimal}`);
    
    // NOTA: Para implementar esto manualmente sin usar parseInt(..., 2),
    // se usaría un bucle For para iterar sobre la cadena, multiplicando cada dígito
    // por 2 elevado a la potencia de su posición.
}

// Para ejecutar:
// binarioADecimal();