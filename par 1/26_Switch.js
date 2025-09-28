/**
 * 26. Sistema de Calificaciones
 * Convierte notas numéricas (0-100) a letras (A, B, C, etc.).
 */
function sistemaCalificaciones() {
    const notaNumerica = parseInt(prompt("Ingresa la nota numérica (0 a 100):"));

    if (isNaN(notaNumerica) || notaNumerica < 0 || notaNumerica > 100) {
        console.log("Por favor, ingresa una nota entre 0 y 100.");
        return;
    }

    let notaLetra;

    // Usamos la división entera (truncada) o rangos para simplificar el switch.
    // En JS, podemos usar un solo valor para rangos, pero es más común usar if/else.
    // Para demostrar el switch, lo haremos por rangos de 10.

    // Dividimos por 10 y usamos Math.floor para obtener el rango (ej: 95/10=9.5 -> 9)
    const rango = Math.floor(notaNumerica / 10);
    
    switch (rango) {
        case 10: // 100
        case 9:  // 90 - 99
            notaLetra = 'A'; // Excelente
            break;
        case 8:  // 80 - 89
            notaLetra = 'B'; // Notable
            break;
        case 7:  // 70 - 79
            notaLetra = 'C'; // Aceptable
            break;
        case 6:  // 60 - 69
            notaLetra = 'D'; // Suficiente
            break;
        default: // 0 - 59
            notaLetra = 'F'; // Insuficiente
            break;
    }

    console.log(`La nota numérica ${notaNumerica} corresponde a la calificación: ${notaLetra}`);
}

// Para ejecutar:
// sistemaCalificaciones();