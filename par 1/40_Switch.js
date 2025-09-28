/**
 * 40. Máximo de Cuatro Números
 * Encuentra el mayor de cuatro números.
 */
function maximoDeCuatro() {
    console.log("Ingresa cuatro números:");
    const n1 = parseFloat(prompt("Número 1:"));
    const n2 = parseFloat(prompt("Número 2:"));
    const n3 = parseFloat(prompt("Número 3:"));
    const n4 = parseFloat(prompt("Número 4:"));

    if (isNaN(n1) || isNaN(n2) || isNaN(n3) || isNaN(n4)) {
        console.log("Por favor, ingresa cuatro números válidos.");
        return;
    }

    // Solución eficiente usando la función Math.max de JavaScript
    const maximo = Math.max(n1, n2, n3, n4);

    console.log(`Los números ingresados son: ${n1}, ${n2}, ${n3}, ${n4}`);
    console.log(`El número máximo es: ${maximo}`);
    
    // NOTA: Para hacerlo estrictamente con if/else if (sin Math.max):
    /*
    let max = n1;
    if (n2 > max) max = n2;
    if (n3 > max) max = n3;
    if (n4 > max) max = n4;
    console.log(`El número máximo es: ${max}`);
    */
}

// Para ejecutar:
// maximoDeCuatro();