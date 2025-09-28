/**
 * 79. Unir Cadenas de un Array
 * Combina todos los elementos de un array de cadenas de texto en una sola cadena.
 */
function unirCadenas() {
    const palabras = ["El", "código", "es", "la", "música", "de", "la", "lógica"];
    
    // El separador se puede cambiar (ej: " " para espacio, "-" para guión)
    const separador = " "; 
    
    let cadenaUnida = "";

    // Usamos un bucle for para concatenar manualmente
    for (let i = 0; i < palabras.length; i++) {
        cadenaUnida += palabras[i];
        
        // Añadimos el separador solo si no es el último elemento
        if (i < palabras.length - 1) {
            cadenaUnida += separador;
        }
    }

    console.log("--- Unión de Cadenas ---");
    console.log(`Array Original: [${palabras.join("|")}]`);
    console.log(`Separador usado: '${separador}'`);
    console.log(`Cadena Resultante: "${cadenaUnida}"`);
    
    // NOTA: La forma nativa y recomendada en JS es:
    // const cadenaNativa = palabras.join(" "); 
}

// Para ejecutar:
// unirCadenas();