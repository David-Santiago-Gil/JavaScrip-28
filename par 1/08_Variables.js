/**
 * 8. Calculadora de Propina
 * Calcula diferentes porcentajes de propina para una cuenta.
 */
function calculadoraPropina() {
    const cuentaTotal = parseFloat(prompt("Ingresa el monto total de la cuenta:"));

    if (isNaN(cuentaTotal) || cuentaTotal <= 0) {
        console.log("Por favor, ingresa un monto válido.");
        return;
    }

    // Definimos los porcentajes comunes de propina
    const porcentajes = [0.10, 0.15, 0.20]; // 10%, 15%, 20%
    
    console.log("--- Resultados de Propina ---");
    console.log(`Monto de la cuenta: $${cuentaTotal.toFixed(2)}`);

    porcentajes.forEach(porcentaje => {
        const propina = cuentaTotal * porcentaje;
        const totalConPropina = cuentaTotal + propina;
        const porcentajeFormato = (porcentaje * 100).toFixed(0) + "%";
        
        console.log(`Propina del ${porcentajeFormato}: $${propina.toFixed(2)} (Total a pagar: $${totalConPropina.toFixed(2)})`);
    });
}

// Para ejecutar:
// calculadoraPropina();