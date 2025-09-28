/**
 * 30. Piedra, Papel o Tijera
 * Implementa el juego clásico contra la computadora usando switch.
 */
function piedraPapelTijera() {
    const eleccionUsuario = prompt("Elige una opción: (Escribe 'P' para Piedra, 'A' para Papel, o 'T' para Tijera)").toUpperCase();

    if (!['P', 'A', 'T'].includes(eleccionUsuario)) {
        console.log("Opción inválida. Debes elegir P, A o T.");
        return;
    }

    // 1. Generar elección de la computadora (número aleatorio 0, 1 o 2)
    const opciones = ['P', 'A', 'T'];
    const indiceComputadora = Math.floor(Math.random() * 3);
    const eleccionComputadora = opciones[indiceComputadora];

    console.log(`Tu elección: ${eleccionUsuario}`);
    console.log(`Elección de la Computadora: ${eleccionComputadora}`);

    let resultado = "";

    // 2. Determinar el resultado usando switch
    if (eleccionUsuario === eleccionComputadora) {
        resultado = "EMPATE 🤝";
    } else {
        // La lógica del switch se centra en lo que gana el usuario
        switch (eleccionUsuario) {
            case 'P': // Usuario eligió Piedra
                // Piedra gana a Tijera ('T')
                resultado = (eleccionComputadora === 'T') ? "¡GANASTE! 🎉 (Piedra rompe Tijera)" : "PERDISTE 😭 (Papel cubre Piedra)";
                break;
            case 'A': // Usuario eligió Papel
                // Papel gana a Piedra ('P')
                resultado = (eleccionComputadora === 'P') ? "¡GANASTE! 🎉 (Papel cubre Piedra)" : "PERDISTE 😭 (Tijera corta Papel)";
                break;
            case 'T': // Usuario eligió Tijera
                // Tijera gana a Papel ('A')
                resultado = (eleccionComputadora === 'A') ? "¡GANASTE! 🎉 (Tijera corta Papel)" : "PERDISTE 😭 (Piedra rompe Tijera)";
                break;
        }
    }

    console.log(`¡El resultado es: ${resultado}!`);
}

// Para ejecutar:
// piedraPapelTijera();