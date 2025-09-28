/**
 * 10. Año Bisiesto
 * Verifica si un año es bisiesto.
 */
function esAnioBisiesto() {
    const anio = parseInt(prompt("Ingresa un año para verificar si es bisiesto (e.g., 2024):"));

    if (isNaN(anio) || anio < 0) {
        console.log("Por favor, ingresa un año válido.");
        return;
    }

    let resultado;

    // Lógica del año bisiesto:
    // (divisible por 4 Y NO divisible por 100) O (divisible por 400)
    if ((anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0) {
        resultado = `✅ El año ${anio} ES un año bisiesto.`;
    } else {
        resultado = `❌ El año ${anio} NO es un año bisiesto.`;
    }

    console.log(resultado);
}

// Para ejecutar:
// esAnioBisiesto();