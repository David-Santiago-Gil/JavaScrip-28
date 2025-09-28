/**
 * 93. Validador de Tarjeta (Algoritmo de Luhn)
 * Utiliza el Algoritmo de Luhn para validar un número de tarjeta.
 * Retorna true si es válido, false en caso contrario.
 */
function validarLuhn(numeroStr) {
    // 1. Limpiar y validar la entrada (solo dígitos)
    const limpio = numeroStr.replace(/\D/g, '');

    if (limpio.length < 13 || limpio.length > 19) {
        return false;
    }

    let suma = 0;
    let paridad = limpio.length % 2; // Determina si empezamos a doblar desde el último o el penúltimo dígito

    // 2. Iterar sobre los dígitos de derecha a izquierda
    for (let i = limpio.length - 1; i >= 0; i--) {
        let digito = parseInt(limpio.charAt(i), 10);
        
        // Si el índice coincide con la paridad, doblamos el dígito
        if (i % 2 !== paridad) {
            digito *= 2;
            // Si el resultado es mayor que 9, restamos 9
            if (digito > 9) {
                digito -= 9;
            }
        }

        suma += digito;
    }

    // 3. Devolver true si el total es divisible por 10
    return suma % 10 === 0;
}

// Para ejecutar:
const tarjetaValida = "49927398716"; // Válido
const tarjetaInvalida = "49927398717"; // Inválido
console.log(`Tarjeta ${tarjetaValida}: ${validarLuhn(tarjetaValida) ? 'VÁLIDA ✅' : 'INVÁLIDA ❌'}`);
console.log(`Tarjeta ${tarjetaInvalida}: ${validarLuhn(tarjetaInvalida) ? 'VÁLIDA ✅' : 'INVÁLIDA ❌'}`);