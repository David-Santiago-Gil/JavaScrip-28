/**
 * 83. Función con Retorno (Return)
 * Define una función que calcula el área de un círculo y devuelve el resultado.
 */

// Fórmula: Área = π * r²
function calcularAreaCirculo(radio) {
    if (radio <= 0 || isNaN(radio)) {
        // En un caso real, se recomienda retornar un valor que indique error (ej: null o throw)
        return null; 
    }
    
    // Math.PI es la constante PI. Math.pow(radio, 2) calcula r².
    const area = Math.PI * Math.pow(radio, 2);
    
    // La palabra clave 'return' envía el valor de vuelta al lugar donde se llamó la función.
    return area;
}

// Para ejecutar:
const radio1 = 5;
const areaCalculada = calcularAreaCirculo(radio1); // La función se ejecuta, el valor se guarda aquí.

if (areaCalculada !== null) {
    console.log(`El área de un círculo con radio ${radio1} es: ${areaCalculada.toFixed(2)}`);
    
    // Podemos usar el resultado devuelto para otras operaciones:
    const dobleArea = areaCalculada * 2;
    console.log(`El doble de esa área es: ${dobleArea.toFixed(2)}`);
} else {
    console.log("Error: El radio debe ser un número positivo.");
}