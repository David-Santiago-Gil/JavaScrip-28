/**
 * 18. Calculadora de Velocidad
 * Calcula Velocidad, Distancia o Tiempo (V=D/T).
 */
function calculadoraVelocidad() {
    const opcion = prompt("¿Qué quieres calcular? (Escribe 'D' para Distancia, 'V' para Velocidad, 'T' para Tiempo)").toUpperCase();

    if (!['D', 'V', 'T'].includes(opcion)) {
        console.log("Opción no válida. Por favor, escribe D, V o T.");
        return;
    }

    console.log(`Seleccionaste calcular: ${opcion}`);

    let distancia, velocidad, tiempo, resultado;

    switch (opcion) {
        case 'D':
            velocidad = parseFloat(prompt("Ingresa la Velocidad:"));
            tiempo = parseFloat(prompt("Ingresa el Tiempo:"));
            if (isNaN(velocidad) || isNaN(tiempo) || velocidad < 0 || tiempo < 0) return console.log("Valores inválidos.");
            resultado = velocidad * tiempo;
            console.log(`Distancia = Velocidad (${velocidad}) x Tiempo (${tiempo}) = ${resultado.toFixed(2)}`);
            break;
        case 'V':
            distancia = parseFloat(prompt("Ingresa la Distancia:"));
            tiempo = parseFloat(prompt("Ingresa el Tiempo:"));
            if (isNaN(distancia) || isNaN(tiempo) || distancia < 0 || tiempo <= 0) return console.log("Valores inválidos (Tiempo debe ser > 0).");
            resultado = distancia / tiempo;
            console.log(`Velocidad = Distancia (${distancia}) / Tiempo (${tiempo}) = ${resultado.toFixed(2)}`);
            break;
        case 'T':
            distancia = parseFloat(prompt("Ingresa la Distancia:"));
            velocidad = parseFloat(prompt("Ingresa la Velocidad:"));
            if (isNaN(distancia) || isNaN(velocidad) || distancia < 0 || velocidad <= 0) return console.log("Valores inválidos (Velocidad debe ser > 0).");
            resultado = distancia / velocidad;
            console.log(`Tiempo = Distancia (${distancia}) / Velocidad (${velocidad}) = ${resultado.toFixed(2)}`);
            break;
    }
}

// Para ejecutar:
// calculadoraVelocidad();