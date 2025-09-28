/**
 * 19. Conversor de Moneda
 * Convierte entre diferentes monedas con tasas fijas.
 */
function conversorDeMoneda() {
    const tasa_USD_a_EUR = 0.93; // 1 USD = 0.93 EUR
    const tasa_EUR_a_COP = 4200; // 1 EUR = 4200 COP (Pesos Colombianos)
    
    const monto = parseFloat(prompt("Ingresa el monto a convertir:"));
    const monedaOrigen = prompt("Ingresa la moneda de origen (USD, EUR, COP):").toUpperCase();
    const monedaDestino = prompt("Ingresa la moneda de destino (USD, EUR, COP):").toUpperCase();

    if (isNaN(monto) || monto < 0 || !['USD', 'EUR', 'COP'].includes(monedaOrigen) || !['USD', 'EUR', 'COP'].includes(monedaDestino)) {
        console.log("Entrada inválida. Asegúrate de ingresar un monto positivo y monedas válidas.");
        return;
    }
    
    let montoUSD = monto; // Primero convertimos todo a USD
    let montoFinal;

    // Paso 1: Convertir la moneda de origen a USD
    if (monedaOrigen === 'EUR') {
        montoUSD = monto / tasa_USD_a_EUR; // EUR a USD
    } else if (monedaOrigen === 'COP') {
        montoUSD = monto / (tasa_EUR_a_COP / tasa_USD_a_EUR); // COP a EUR a USD
    }

    // Paso 2: Convertir de USD a la moneda de destino
    if (monedaDestino === 'USD') {
        montoFinal = montoUSD;
    } else if (monedaDestino === 'EUR') {
        montoFinal = montoUSD * tasa_USD_a_EUR; // USD a EUR
    } else if (monedaDestino === 'COP') {
        montoFinal = montoUSD * (tasa_EUR_a_COP / tasa_USD_a_EUR); // USD a EUR a COP
    }

    console.log(`Resultado: ${monto.toFixed(2)} ${monedaOrigen} es igual a ${montoFinal.toFixed(2)} ${monedaDestino}`);
    console.log(`(Tasas de cambio utilizadas: 1 USD = ${tasa_USD_a_EUR} EUR, 1 EUR = ${tasa_EUR_a_COP} COP)`);
}

// Para ejecutar:
// conversorDeMoneda();