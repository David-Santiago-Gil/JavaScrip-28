/**
 * 6. Calculadora de IMC (Índice de Masa Corporal)
 * Calcula el IMC y muestra un mensaje de clasificación.
 */
function calculadoraIMC() {
    // Pedimos el peso en kilogramos y la altura en metros
    const peso = parseFloat(prompt("Ingresa tu peso en kilogramos (kg):"));
    const altura = parseFloat(prompt("Ingresa tu altura en metros (m):"));

    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        console.log("Por favor, ingresa valores válidos para peso y altura.");
        return;
    }

    // Fórmula del IMC: peso / altura²
    // Usamos Math.pow(altura, 2) o simplemente altura * altura
    const imc = peso / Math.pow(altura, 2);
    
    let clasificacion = "";

    // Clasificación de la OMS (aproximada)
    if (imc < 18.5) {
        clasificacion = "Bajo peso";
    } else if (imc >= 18.5 && imc < 24.9) {
        clasificacion = "Peso normal";
    } else if (imc >= 25 && imc < 29.9) {
        clasificacion = "Sobrepeso";
    } else {
        clasificacion = "Obesidad";
    }

    console.log("--- Resultado del Cálculo de IMC ---");
    console.log(`Tu IMC es: ${imc.toFixed(2)}`);
    console.log(`Clasificación: ${clasificacion}`);
}

// Para ejecutar:
// calculadoraIMC();