/**
 * 39. Clasificación de Clima
 * Clasifica el clima (Frío, Templado, Caluroso) según una temperatura.
 */
function clasificacionClima() {
    const temperatura = parseFloat(prompt("Ingresa la temperatura en Celsius (°C):"));

    if (isNaN(temperatura)) {
        console.log("Por favor, ingresa un valor de temperatura válido.");
        return;
    }

    let clasificacion;

    // Usamos rangos de temperatura. El switch no es ideal para rangos directos,
    // por lo que usaremos if/else if. Si el ejercicio exige un switch,
    // se usaría una lógica más compleja de mapeo, pero la solución con if es la más práctica.
    
    if (temperatura <= 10) {
        clasificacion = "Frío 🥶";
    } else if (temperatura > 10 && temperatura <= 25) {
        clasificacion = "Templado 😎";
    } else { // temperatura > 25
        clasificacion = "Caluroso 🔥";
    }

    console.log(`La temperatura de ${temperatura}°C se clasifica como: ${clasificacion}`);
}

// Para ejecutar:
// clasificacionClima();