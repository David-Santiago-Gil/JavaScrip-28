/**
 * 28. Calculadora de Salario
 * Calcula salario según horas trabajadas y tipo de empleado (con tarifas fijas).
 */
function calculadoraSalario() {
    const horasTrabajadas = parseFloat(prompt("Ingresa las horas trabajadas en la semana:"));
    const tipoEmpleado = prompt("Ingresa el tipo de empleado ('A' para Senior, 'B' para Junior):").toUpperCase();

    if (isNaN(horasTrabajadas) || horasTrabajadas < 0) {
        console.log("Por favor, ingresa un número de horas válido.");
        return;
    }

    let tarifaPorHora = 0;

    // Usamos switch para determinar la tarifa base
    switch (tipoEmpleado) {
        case 'A':
            tarifaPorHora = 35.00; // Tarifa para Senior
            break;
        case 'B':
            tarifaPorHora = 20.00; // Tarifa para Junior
            break;
        default:
            console.log("Tipo de empleado no reconocido. Usando tarifa base de $15.00.");
            tarifaPorHora = 15.00;
            break;
    }
    
    let salarioBruto = horasTrabajadas * tarifaPorHora;
    let mensajeHorasExtras = "";

    // Lógica para horas extras (más de 40 horas)
    if (horasTrabajadas > 40) {
        const horasNormales = 40;
        const horasExtra = horasTrabajadas - horasNormales;
        const tarifaExtra = tarifaPorHora * 1.5; // 50% de aumento por extra
        
        salarioBruto = (horasNormales * tarifaPorHora) + (horasExtra * tarifaExtra);
        mensajeHorasExtras = ` (Incluye ${horasExtra.toFixed(1)} horas extra pagadas a $${tarifaExtra.toFixed(2)})`;
    }


    console.log("--- Resumen de Salario ---");
    console.log(`Tipo de Empleado: ${tipoEmpleado}`);
    console.log(`Tarifa por hora: $${tarifaPorHora.toFixed(2)}`);
    console.log(`Salario Bruto: $${salarioBruto.toFixed(2)}` + mensajeHorasExtras);
}

// Para ejecutar:
// calculadoraSalario();