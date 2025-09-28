/**
 * 99. Simulador de Dados
 * Simula el lanzamiento de 'cantidad' de dados de 'caras' lados.
 * Retorna la suma total.
 */
function lanzarDados(cantidad, caras = 6) {
    if (isNaN(cantidad) || cantidad <= 0 || isNaN(caras) || caras < 2) {
        return "Error: Ingresa una cantidad de dados válida y al menos 2 caras.";
    }

    let sumaTotal = 0;
    let resultadosIndividuales = [];

    // Bucle para lanzar cada dado
    for (let i = 0; i < cantidad; i++) {
        // Math.random() genera un número entre 0 (incluido) y 1 (excluido)
        // Math.floor(...) asegura que el resultado sea un entero
        // El resultado está entre 1 y 'caras'
        const resultadoDado = Math.floor(Math.random() * caras) + 1;
        
        sumaTotal += resultadoDado;
        resultadosIndividuales.push(resultadoDado);
    }

    console.log(`\n--- Simulación de Dados ---`);
    console.log(`Dados lanzados: ${cantidad} de ${caras} caras.`);
    console.log(`Resultados: [${resultadosIndividuales.join(", ")}]`);

    return sumaTotal;
}

// Para ejecutar:
const lanzamiento1 = lanzarDados(2, 6); // Dos dados de 6 caras
console.log(`Suma total del lanzamiento 1: ${lanzamiento1}`);

const lanzamiento2 = lanzarDados(3, 10); // Tres dados de 10 caras
console.log(`Suma total del lanzamiento 2: ${lanzamiento2}`);