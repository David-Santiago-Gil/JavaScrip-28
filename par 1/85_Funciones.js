/**
 * 85. Función de Año Bisiesto
 * Recibe un año y retorna true si es bisiesto, o false si no lo es.
 */
function esAnioBisiesto(anio) {
    if (isNaN(anio) || anio < 0) {
        return false;
    }

    // Un año es bisiesto si es divisible por 4,
    // excepto si es divisible por 100,
    // pero SÍ si es divisible por 400.
    
    // NOTA: Esta es la lógica implementada en el ejercicio #10
    const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
    
    return esBisiesto;
}

// Para ejecutar:
const anio1 = 2024; // Debería ser bisiesto (Divisible por 4, no por 100)
console.log(`¿${anio1} es bisiesto? ${esAnioBisiesto(anio1) ? 'Sí' : 'No'}`); // Output: Sí

const anio2 = 1900; // No debería ser bisiesto (Divisible por 100, no por 400)
console.log(`¿${anio2} es bisiesto? ${esAnioBisiesto(anio2) ? 'Sí' : 'No'}`); // Output: No