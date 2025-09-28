/**
 * 92. Generador de Tablas
 * Recibe un número y retorna un array con su tabla de multiplicar hasta un límite.
 */
function generarTablaMultiplicar(n, limite = 10) {
    if (isNaN(n) || !Number.isInteger(n) || isNaN(limite) || !Number.isInteger(limite) || limite <= 0) {
        return ["Error: Ingresa números enteros positivos válidos."];
    }
    
    let tabla = [];
    
    // El bucle for genera cada línea de la tabla
    for (let i = 1; i <= limite; i++) {
        const resultado = n * i;
        tabla.push(`${n} x ${i} = ${resultado}`);
    }
    
    return tabla;
}

// Para ejecutar:
const tablaDel7 = generarTablaMultiplicar(7, 5);
console.log(`\n--- Tabla del 7 (hasta 5) ---`);
tablaDel7.forEach(linea => console.log(linea));
console.log("----------------------------");