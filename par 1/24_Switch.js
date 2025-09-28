/**
 * 24. Calculadora de Figuras
 * Calcula área y perímetro de diferentes figuras geométricas.
 */
function calculadoraFiguras() {
    const opcion = prompt("¿Qué figura deseas calcular? (Escribe 'C' para Círculo, 'R' para Rectángulo, 'T' para Triángulo):").toUpperCase();

    switch (opcion) {
        case 'C': // Círculo: Área = π * r², Perímetro = 2 * π * r
            const radio = parseFloat(prompt("Ingresa el radio del círculo:"));
            if (isNaN(radio) || radio < 0) return console.log("Radio inválido.");
            
            const areaC = Math.PI * radio * radio;
            const perimetroC = 2 * Math.PI * radio;
            
            console.log("--- Resultados del Círculo ---");
            console.log(`Radio: ${radio}`);
            console.log(`Área: ${areaC.toFixed(2)}`);
            console.log(`Perímetro/Circunferencia: ${perimetroC.toFixed(2)}`);
            break;

        case 'R': // Rectángulo: Área = base * altura, Perímetro = 2 * (base + altura)
            const base = parseFloat(prompt("Ingresa la base del rectángulo:"));
            const altura = parseFloat(prompt("Ingresa la altura del rectángulo:"));
            if (isNaN(base) || isNaN(altura) || base < 0 || altura < 0) return console.log("Valores inválidos.");
            
            const areaR = base * altura;
            const perimetroR = 2 * (base + altura);
            
            console.log("--- Resultados del Rectángulo ---");
            console.log(`Área: ${areaR.toFixed(2)}`);
            console.log(`Perímetro: ${perimetroR.toFixed(2)}`);
            break;

        case 'T': // Triángulo (simple, área con base/altura): Área = (base * altura) / 2
            const baseT = parseFloat(prompt("Ingresa la base del triángulo:"));
            const alturaT = parseFloat(prompt("Ingresa la altura del triángulo:"));
            if (isNaN(baseT) || isNaN(alturaT) || baseT < 0 || alturaT < 0) return console.log("Valores inválidos.");

            const lado1 = parseFloat(prompt("Ingresa el lado 1 (para perímetro):"));
            const lado2 = parseFloat(prompt("Ingresa el lado 2 (para perímetro):"));
            const lado3 = parseFloat(prompt("Ingresa el lado 3 (para perímetro):"));
            if (isNaN(lado1) || isNaN(lado2) || isNaN(lado3) || lado1 < 0 || lado2 < 0 || lado3 < 0) return console.log("Valores de lados inválidos.");
            
            const areaT = (baseT * alturaT) / 2;
            const perimetroT = lado1 + lado2 + lado3;

            console.log("--- Resultados del Triángulo ---");
            console.log(`Área: ${areaT.toFixed(2)}`);
            console.log(`Perímetro: ${perimetroT.toFixed(2)}`);
            break;

        default:
            console.log("Opción no válida. Por favor, elige C, R o T.");
            break;
    }
}

// Para ejecutar:
// calculadoraFiguras();