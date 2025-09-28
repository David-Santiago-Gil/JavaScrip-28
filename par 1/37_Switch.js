/**
 * 37. Validar Mes
 * Valida si un número corresponde a un mes válido (1-12).
 */
function validarMes() {
    const mes = parseInt(prompt("Ingresa un número para verificar si es un mes (1 al 12):"));

    if (isNaN(mes)) {
        console.log("Por favor, ingresa un valor numérico.");
        return;
    }

    let esValido;

    // Usamos switch para cubrir el rango de 1 a 12
    switch (mes) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
        case 6:
        case 7:
        case 8:
        case 9:
        case 10:
        case 11:
        case 12:
            esValido = true;
            break;
        default:
            esValido = false;
            break;
    }

    if (esValido) {
        console.log(`✅ El número ${mes} ES un número de mes válido.`);
    } else {
        console.log(`❌ El número ${mes} NO es un número de mes válido (Debe estar entre 1 y 12).`);
    }
}

// Para ejecutar:
// validarMes();