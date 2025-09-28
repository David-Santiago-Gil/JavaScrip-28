/**
 * 21. Calculadora con Switch
 * Implementa una calculadora usando switch para las operaciones.
 */
function calculadoraSwitch() {
    const num1 = parseFloat(prompt("Ingresa el primer número:"));
    const num2 = parseFloat(prompt("Ingresa el segundo número:"));
    const operacion = prompt("Ingresa la operación (+, -, *, /):");

    if (isNaN(num1) || isNaN(num2)) {
        console.log("Por favor, ingresa números válidos.");
        return;
    }

    let resultado;

    // Usamos switch para manejar las diferentes operaciones
    switch (operacion) {
        case '+':
            resultado = num1 + num2;
            break;
        case '-':
            resultado = num1 - num2;
            break;
        case '*':
            resultado = num1 * num2;
            break;
        case '/':
            // Verificación específica para división por cero
            if (num2 === 0) {
                console.log("Error: No se puede dividir por cero.");
                return;
            }
            resultado = num1 / num2;
            break;
        default:
            console.log("Operación no válida. Usa +, -, *, o /.");
            return;
    }

    console.log(`El resultado de ${num1} ${operacion} ${num2} es: ${resultado.toFixed(2)}`);
}

// Para ejecutar:
// calculadoraSwitch();