/**
 * 20. Calculadora de Interés Simple
 * Calcula Interés (I), Capital (C), Tasa (R) o Tiempo (T). I = C * R * T
 */
function calculadoraInteresSimple() {
    const opcion = prompt("¿Qué quieres calcular? (Escribe 'I' para Interés, 'C' para Capital, 'R' para Tasa, 'T' para Tiempo)").toUpperCase();

    if (!['I', 'C', 'R', 'T'].includes(opcion)) {
        console.log("Opción no válida. Por favor, escribe I, C, R o T.");
        return;
    }

    console.log(`Seleccionaste calcular: ${opcion}`);

    let C, R, T, I, resultado;

    // Las tasas (R) se ingresan como porcentaje, pero se usan como decimal (ej: 5% -> 0.05)

    switch (opcion) {
        case 'I': // Calcular Interés: I = C * R * T
            C = parseFloat(prompt("Capital (C):"));
            R = parseFloat(prompt("Tasa anual en % (R):")) / 100;
            T = parseFloat(prompt("Tiempo en años (T):"));
            if (isNaN(C) || isNaN(R) || isNaN(T) || C < 0 || T < 0) return console.log("Valores inválidos.");
            resultado = C * R * T;
            console.log(`Interés (I) = ${resultado.toFixed(2)}`);
            break;
        case 'C': // Calcular Capital: C = I / (R * T)
            I = parseFloat(prompt("Interés (I):"));
            R = parseFloat(prompt("Tasa anual en % (R):")) / 100;
            T = parseFloat(prompt("Tiempo en años (T):"));
            if (isNaN(I) || isNaN(R) || isNaN(T) || R <= 0 || T <= 0) return console.log("Valores inválidos.");
            resultado = I / (R * T);
            console.log(`Capital (C) = ${resultado.toFixed(2)}`);
            break;
        case 'R': // Calcular Tasa: R = I / (C * T)
            I = parseFloat(prompt("Interés (I):"));
            C = parseFloat(prompt("Capital (C):"));
            T = parseFloat(prompt("Tiempo en años (T):"));
            if (isNaN(I) || isNaN(C) || isNaN(T) || C <= 0 || T <= 0) return console.log("Valores inválidos.");
            resultado = (I / (C * T)) * 100;
            console.log(`Tasa (R) = ${resultado.toFixed(2)}% anual`);
            break;
        case 'T': // Calcular Tiempo: T = I / (C * R)
            I = parseFloat(prompt("Interés (I):"));
            C = parseFloat(prompt("Capital (C):"));
            R = parseFloat(prompt("Tasa anual en % (R):")) / 100;
            if (isNaN(I) || isNaN(C) || isNaN(R) || C <= 0 || R <= 0) return console.log("Valores inválidos.");
            resultado = I / (C * R);
            console.log(`Tiempo (T) = ${resultado.toFixed(2)} años`);
            break;
    }
}

// Para ejecutar:
// calculadoraInteresSimple();