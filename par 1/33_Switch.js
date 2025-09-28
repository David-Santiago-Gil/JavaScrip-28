/**
 * 33. Conversor de Números a Texto
 * Convierte un número del 1 al 10 a su representación en texto.
 */
function numeroATexto() {
    const numero = parseInt(prompt("Ingresa un número del 1 al 10:"));

    if (isNaN(numero) || numero < 1 || numero > 10) {
        console.log("Error: Por favor, ingresa un número entero entre 1 y 10.");
        return;
    }

    let texto;

    switch (numero) {
        case 1:
            texto = "Uno";
            break;
        case 2:
            texto = "Dos";
            break;
        case 3:
            texto = "Tres";
            break;
        case 4:
            texto = "Cuatro";
            break;
        case 5:
            texto = "Cinco";
            break;
        case 6:
            texto = "Seis";
            break;
        case 7:
            texto = "Siete";
            break;
        case 8:
            texto = "Ocho";
            break;
        case 9:
            texto = "Nueve";
            break;
        case 10:
            texto = "Diez";
            break;
        // No necesitamos 'default' porque ya validamos el rango con 'if'.
    }

    console.log(`El número ${numero} en texto es: ${texto}`);
}

// Para ejecutar:
// numeroATexto();