/**
 * 77. Array de Objetos Filtrado
 * Filtra un array de objetos según el valor de una propiedad.
 */
function filtrarObjetos() {
    // Array de objetos de ejemplo
    const personas = [
        { nombre: "Ana", edad: 25 },
        { nombre: "Luis", edad: 17 },
        { nombre: "Marta", edad: 32 },
        { nombre: "Pedro", edad: 16 }
    ]; 
    
    const edadMinima = 18;
    
    let mayoresDeEdad = []; // Array auxiliar para almacenar los resultados
    
    // Recorremos el array de objetos
    for (let i = 0; i < personas.length; i++) {
        const persona = personas[i];
        
        // Comprobamos la condición: ¿La propiedad 'edad' es mayor o igual a 18?
        if (persona.edad >= edadMinima) {
            mayoresDeEdad.push(persona);
        }
    }

    console.log("--- Filtrado de Personas ---");
    console.log(`Array Original (4 personas)`);
    console.log(`Condición de filtrado: Edad >= ${edadMinima}`);
    
    mayoresDeEdad.forEach(p => {
        console.log(`✅ ${p.nombre} (Edad: ${p.edad})`);
    });
    
    console.log(`Total de personas mayores de ${edadMinima}: ${mayoresDeEdad.length}`);
}

// Para ejecutar:
// filtrarObjetos();