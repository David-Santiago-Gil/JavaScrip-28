/**
 * 46. Palíndromo
 * Verifica si una palabra o frase es un palíndromo (ej: "oso", "anita lava la tina").
 */
function verificarPalindromo() {
    const texto = prompt("Ingresa una palabra o frase para verificar si es palíndromo:");
    
    if (!texto) {
        console.log("No ingresaste ningún texto.");
        return;
    }

    // 1. Limpiar el texto: quitar espacios y pasar a minúsculas
    const limpio = texto.toLowerCase().replace(/[^a-z0-9]/g, ''); 
    // La expresión regular quita todo lo que no sea letra o número
    
    let invertida = "";

    // 2. Usamos un bucle para generar la cadena invertida (como en el ejercicio 45)
    for (let i = limpio.length - 1; i >= 0; i--) {
        invertida += limpio[i];
    }

    let resultado;
    
    // 3. Comparar el texto limpio con su versión invertida
    if (limpio === invertida) {
        resultado = `✅ ES un Palíndromo (se lee igual al derecho y al revés).`;
    } else {
        resultado = `❌ NO es un Palíndromo (Original: "${limpio}", Invertido: "${invertida}").`;
    }

    console.log(`Texto ingresado: "${texto}"`);
    console.log(resultado);
}

// Para ejecutar:
// verificarPalindromo();