/**
 * 36. Tipo de Carácter
 * Clasifica un carácter como vocal, consonante o dígito.
 */
function tipoDeCaracter() {
    const caracter = prompt("Ingresa un único carácter:").toLowerCase();

    if (!caracter || caracter.length !== 1) {
        console.log("Por favor, ingresa exactamente un carácter.");
        return;
    }

    let clasificacion = "";

    // Usamos switch para evaluar si es una vocal
    switch (caracter) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            clasificacion = "Vocal";
            break;
        default:
            // Si no es vocal, verificamos si es un dígito
            if (caracter >= '0' && caracter <= '9') {
                clasificacion = "Dígito";
            } else if (caracter >= 'b' && caracter <= 'z') {
                // Asumimos que es una letra del alfabeto (consonante)
                clasificacion = "Consonante";
            } else {
                clasificacion = "Símbolo/Otro Carácter";
            }
            break;
    }

    console.log(`El carácter '${caracter}' es: ${clasificacion}`);
}

// Para ejecutar:
// tipoDeCaracter();