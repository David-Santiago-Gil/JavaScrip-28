/**
 * 12. Contador de Dígitos
 * Cuenta cuántos dígitos tiene un número.
 */
function contadorDeDigitos() {
    let entrada = prompt("Ingresa un número entero (e.g., 12345):");

    // Limpiamos la entrada para manejar posibles signos negativos o comas,
    // y la convertimos a cadena de texto para contar su longitud.
    
    // 1. Convertir a string
    let numeroStr = String(entrada);
    
    // 2. Eliminar el signo negativo si existe (para contar solo dígitos)
    numeroStr = numeroStr.replace('-', '');
    
    // 3. Eliminar puntos o comas decimales si existen (contamos solo enteros)
    numeroStr = numeroStr.replace('.', '');
    numeroStr = numeroStr.replace(',', '');

    // 4. Verificar si quedó algo válido
    if (numeroStr.length === 0 || isNaN(Number(numeroStr))) {
        console.log("Por favor, ingresa un número válido.");
        return;
    }
    
    // El número de dígitos es la longitud de la cadena procesada
    const digitos = numeroStr.length;

    console.log(`El número ingresado tiene ${digitos} dígitos.`);
}

// Para ejecutar:
// contadorDeDigitos();