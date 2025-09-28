/**
 * 23. Estación del Año
 * Determina la estación según el mes (1=Enero, 12=Diciembre).
 */
function estacionDelAnio() {
    const mes = parseInt(prompt("Ingresa el número del mes (1=Enero, 12=Diciembre):"));

    if (isNaN(mes) || mes < 1 || mes > 12) {
        console.log("Entrada inválida. Por favor, ingresa un número de mes del 1 al 12.");
        return;
    }

    let estacion;

    // Clasificación de estaciones (Hemisferio Norte)
    switch (mes) {
        case 12: // Diciembre
        case 1:  // Enero
        case 2:  // Febrero
            estacion = "Invierno ❄️";
            break;
        case 3:  // Marzo
        case 4:  // Abril
        case 5:  // Mayo
            estacion = "Primavera 🌷";
            break;
        case 6:  // Junio
        case 7:  // Julio
        case 8:  // Agosto
            estacion = "Verano ☀️";
            break;
        case 9:  // Septiembre
        case 10: // Octubre
        case 11: // Noviembre
            estacion = "Otoño 🍂";
            break;
    }

    console.log(`El mes ${mes} (Hemisferio Norte) corresponde a la estación: ${estacion}`);
}

// Para ejecutar:
// estacionDelAnio();