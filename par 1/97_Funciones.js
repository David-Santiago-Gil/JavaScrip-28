/**
 * 97. Calculadora Científica
 * Función que realiza operaciones científicas y delega la lógica.
 */
function calculadoraCientifica(operacion, valor1, valor2 = null) {
    if (isNaN(valor1)) {
        return "Error: Valor principal no es un número.";
    }

    let resultado;

    switch (operacion.toLowerCase()) {
        case 'sin': // Seno
            // Math.sin usa radianes, convertimos de grados a radianes: grados * (PI / 180)
            const radianes = valor1 * (Math.PI / 180); 
            resultado = Math.sin(radianes);
            break;
        case 'log': // Logaritmo natural (ln)
            if (valor1 <= 0) return "Error: Logaritmo solo para números positivos.";
            resultado = Math.log(valor1);
            break;
        case 'sqrt': // Raíz cuadrada
            if (valor1 < 0) return "Error: Raíz cuadrada solo para números no negativos.";
            resultado = Math.sqrt(valor1);
            break;
        case 'pow': // Potencia (requiere valor2)
            if (valor2 === null || isNaN(valor2)) return "Error: Potencia requiere un exponente.";
            resultado = Math.pow(valor1, valor2);
            break;
        default:
            return `Error: Operación '${operacion}' no reconocida.`;
    }

    return `Resultado de ${operacion.toUpperCase()}(${valor1}): ${resultado.toFixed(4)}`;
}

// Para ejecutar:
console.log("--- Calculadora Científica ---");
console.log(calculadoraCientifica('sin', 90));      // Sin(90 grados)
console.log(calculadoraCientifica('log', 10));      // Logaritmo natural de 10
console.log(calculadoraCientifica('sqrt', 64));     // Raíz cuadrada de 64
console.log(calculadoraCientifica('pow', 2, 8));    // 2 elevado a la 8