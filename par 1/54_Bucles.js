/**
 * 54. Promedio de Notas
 * Calcula el promedio de N notas ingresadas por el usuario.
 */
function promedioDeNotas() {
    const totalNotas = parseInt(prompt("¿Cuántas notas deseas promediar?"));

    if (isNaN(totalNotas) || totalNotas <= 0) {
        console.log("Por favor, ingresa una cantidad de notas válida y positiva.");
        return;
    }

    let sumaNotas = 0;
    let notasValidas = 0;

    // Bucle para pedir e ir sumando cada nota
    for (let i = 1; i <= totalNotas; i++) {
        const nota = parseFloat(prompt(`Ingresa la nota ${i} de ${totalNotas} (0-100):`));

        if (isNaN(nota) || nota < 0 || nota > 100) {
            console.log(`[AVISO] Nota ${i} inválida. Se ignorará en el cálculo.`);
            continue; // Ignora esta nota y pasa a la siguiente iteración
        }
        
        sumaNotas += nota;
        notasValidas++;
    }
    
    let promedio = 0;
    
    // Verificamos si se ingresó al menos una nota válida
    if (notasValidas > 0) {
        promedio = sumaNotas / notasValidas;
        console.log(`\n--- Resultado del Promedio ---`);
        console.log(`Total de notas válidas: ${notasValidas}`);
        console.log(`Suma total de notas: ${sumaNotas.toFixed(2)}`);
        console.log(`Promedio Final: ${promedio.toFixed(2)}`);
        
        if (promedio >= 60) {
            console.log("¡Felicidades! Aprobado. 🎉");
        } else {
            console.log("Reprobado. 🙁");
        }
    } else {
        console.log("No se pudo calcular el promedio porque no se ingresaron notas válidas.");
    }
}

// Para ejecutar:
// promedioDeNotas();