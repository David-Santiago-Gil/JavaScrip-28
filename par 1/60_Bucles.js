/**
 * 60. Número Capicúa (Palíndromo Numérico)
 * Verifica si un número se lee igual al derecho y al revés (ej: 121, 3553).
 */
function esCapicua() {
    const numeroOriginalStr = prompt("Ingresa un número entero para verificar si es capicúa:");
    
    // Convertimos a número entero absoluto para la lógica
    let numero = Math.abs(parseInt(numeroOriginalStr));

    if (isNaN(numero)) {
        console.log("Por favor, ingresa un número entero válido.");
        return;
    }
    
    let numeroTemporal = numero; // Usaremos esta variable para modificarla en el bucle
    let numeroInvertido = 0;

    // Usamos un bucle while para invertir el número (lógica numérica)
    while (numeroTemporal > 0) {
        // 1. Obtener el último dígito
        const digito = numeroTemporal % 10;
        
        // 2. Añadir el dígito al número invertido (lo "empujamos" a la izquierda)
        numeroInvertido = (numeroInvertido * 10) + digito;
        
        // 3. Quitar el último dígito del número temporal
        numeroTemporal = Math.floor(numeroTemporal / 10);
    }

    let resultado;
    
    // Comparamos el original con el invertido
    if (numero === numeroInvertido) {
        resultado = `✅ El número ${numero} ES capicúa.`;
    } else {
        resultado = `❌ El número ${numero} NO es capicúa (Invertido: ${numeroInvertido}).`;
    }

    console.log(resultado);
}

// Para ejecutar:
// esCapicua();