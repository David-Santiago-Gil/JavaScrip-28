/**
 * 1. Calculadora Básica
 * Pide dos números y muestra las cuatro operaciones básicas.
 */
function calculadoraBasica() {
    // Usamos prompt para pedir los números y parseFloat para manejar decimales
    const num1 = parseFloat(prompt("Ingresa el primer número:"));
    const num2 = parseFloat(prompt("Ingresa el segundo número:"));

    // Verificamos que las entradas sean números válidos
    if (isNaN(num1) || isNaN(num2)) {
        console.log("Por favor, ingresa números válidos.");
        return;
    }

    const suma = num1 + num2;
    const resta = num1 - num2;
    const multiplicacion = num1 * num2;
    // La división se verifica para evitar dividir por cero
    const division = num2 !== 0 ? num1 / num2 : "Indefinida (División por cero)";

    console.log("--- Resultado de la Calculadora Básica ---");
    console.log(`Suma: ${num1} + ${num2} = ${suma}`);
    console.log(`Resta: ${num1} - ${num2} = ${resta}`);
    console.log(`Multiplicación: ${num1} * ${num2} = ${multiplicacion}`);
    console.log(`División: ${num1} / ${num2} = ${division}`);
}

// Para ejecutar:
// calculadoraBasica();