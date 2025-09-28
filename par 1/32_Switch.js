/**
 * 32. Tipo de Triángulo
 * Clasifica un triángulo según sus lados (Equilátero, Isósceles, Escaleno).
 */
function tipoDeTriangulo() {
    console.log("Ingresa la longitud de los tres lados del triángulo:");
    const ladoA = parseFloat(prompt("Lado A:"));
    const ladoB = parseFloat(prompt("Lado B:"));
    const ladoC = parseFloat(prompt("Lado C:"));

    if (isNaN(ladoA) || isNaN(ladoB) || isNaN(ladoC) || ladoA <= 0 || ladoB <= 0 || ladoC <= 0) {
        console.log("Por favor, ingresa longitudes de lado válidas y positivas.");
        return;
    }

    // 1. Verificar si es un triángulo válido (suma de dos lados > tercer lado)
    if (ladoA + ladoB <= ladoC || ladoA + ladoC <= ladoB || ladoB + ladoC <= ladoA) {
        console.log("❌ Estos lados no pueden formar un triángulo válido.");
        return;
    }

    let tipo;

    // 2. Usamos if/else if (aunque se puede simular con switch, es más limpio con if)
    // Para usar switch, deberíamos concatenar los resultados de las comparaciones:
    
    // Concatenamos 1 (igual) o 0 (diferente) para los 3 pares de lados (A=B, B=C, A=C)
    const clasificacionSwitch = (ladoA === ladoB ? "1" : "0") + 
                                (ladoB === ladoC ? "1" : "0") + 
                                (ladoA === ladoC ? "1" : "0"); 
                                
    // Ejemplo: 
    // Equilátero: A=B, B=C, A=C -> "111"
    // Isósceles (A=B, C dif): A=B, B!=C, A!=C -> "100"

    switch (clasificacionSwitch) {
        case "111":
            tipo = "EQUILÁTERO"; // Los tres lados son iguales
            break;
        case "100":
        case "010":
        case "001":
            // 100: A=B, B!=C, A!=C
            // 010: A!=B, B=C, A!=C
            // 001: A!=B, B!=C, A=C
            tipo = "ISÓSCELES"; // Dos lados son iguales
            break;
        case "000":
            tipo = "ESCALENO"; // Ningún lado es igual
            break;
        default:
             // Esto captura casos como 110, 101, 011 que realmente no son posibles
             // ya que si A=B y B=C, entonces A debe ser igual a C (sería 111).
             // Si el triángulo es válido, la lógica garantiza que solo serán 111, 000, 100, 010, 001.
            tipo = "Indeterminado o Error Lógico"; 
            break;
    }

    console.log(`Lados: A=${ladoA}, B=${ladoB}, C=${ladoC}`);
    console.log(`El triángulo es: ${tipo}`);
}

// Para ejecutar:
// tipoDeTriangulo();