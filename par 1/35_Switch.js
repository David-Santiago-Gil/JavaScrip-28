/**
 * 35. Calculadora Científica Básica
 * Simula operaciones científicas básicas (raíz cuadrada, potencia, logaritmo).
 */
function calculadoraCientifica() {
    const operacion = prompt("Elige una operación: ('R' Raíz Cuadrada, 'P' Potencia, 'L' Logaritmo Base 10):").toUpperCase();

    let valor1, valor2, resultado;

    switch (operacion) {
        case 'R': // Raíz Cuadrada (Math.sqrt)
            valor1 = parseFloat(prompt("Ingresa el número para la raíz cuadrada:"));
            if (isNaN(valor1) || valor1 < 0) return console.log("Valor inválido para raíz cuadrada.");
            resultado = Math.sqrt(valor1);
            console.log(`√${valor1} = ${resultado.toFixed(4)}`);
            break;
            
        case 'P': // Potencia (Math.pow)
            valor1 = parseFloat(prompt("Ingresa la base:"));
            valor2 = parseFloat(prompt("Ingresa el exponente:"));
            if (isNaN(valor1) || isNaN(valor2)) return console.log("Valores inválidos.");
            resultado = Math.pow(valor1, valor2);
            console.log(`${valor1}^${valor2} = ${resultado.toFixed(4)}`);
            break;

        case 'L': // Logaritmo Base 10 (Math.log10)
            valor1 = parseFloat(prompt("Ingresa el número para el logaritmo (debe ser positivo):"));
            if (isNaN(valor1) || valor1 <= 0) return console.log("Valor inválido para logaritmo.");
            resultado = Math.log10(valor1);
            console.log(`log10(${valor1}) = ${resultado.toFixed(4)}`);
            break;

        default:
            console.log("Operación científica no reconocida. Intenta R, P o L.");
            break;
    }
}

// Para ejecutar:
// calculadoraCientifica();