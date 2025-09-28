/**
 * 31. Días en el Mes
 * Muestra cuántos días tiene un mes específico, considerando año bisiesto.
 */
function diasEnElMes() {
    const mes = parseInt(prompt("Ingresa el número del mes (1=Enero, 12=Diciembre):"));
    
    if (isNaN(mes) || mes < 1 || mes > 12) {
        console.log("Entrada inválida. Por favor, ingresa un número de mes del 1 al 12.");
        return;
    }

    let anio = 0; // Se inicializa para el alcance

    // Función auxiliar (copiada del ejercicio 10)
    const esBisiesto = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

    let dias;

    // Usamos switch para los casos comunes
    switch (mes) {
        case 4: // Abril
        case 6: // Junio
        case 9: // Septiembre
        case 11: // Noviembre
            dias = 30;
            break;
        case 1: // Enero
        case 3: // Marzo
        case 5: // Mayo
        case 7: // Julio
        case 8: // Agosto
        case 10: // Octubre
        case 12: // Diciembre
            dias = 31;
            break;
        case 2: // Febrero (Requiere verificación de año bisiesto)
            anio = parseInt(prompt("Ingresa el año para verificar si es bisiesto (e.g., 2024):"));
            if (isNaN(anio) || anio < 0) {
                console.log("Año inválido. Asumiendo 28 días.");
                dias = 28;
                break;
            }
            dias = esBisiesto(anio) ? 29 : 28;
            console.log(`(${anio} ${esBisiesto(anio) ? 'ES' : 'NO ES'} bisiesto)`);
            break;
    }

    console.log(`El mes ${mes} tiene ${dias} días.`);
}

// Para ejecutar:
// diasEnElMes();