/**
 * 96. Manipulador de Archivos (Simulación)
 * Simula operaciones básicas con archivos usando un objeto para representar el sistema.
 */
function manipuladorArchivos() {
    // Objeto para simular el sistema de archivos (nombre de archivo: contenido)
    let sistemaArchivos = {
        "readme.txt": "Bienvenido al sistema de archivos simulado.",
        "data.json": "{'status': 'ok'}"
    };

    /**
     * Función interna que simula leer un archivo
     */
    function leerArchivo(nombre) {
        if (sistemaArchivos.hasOwnProperty(nombre)) {
            return `[LEÍDO] Contenido de '${nombre}': ${sistemaArchivos[nombre]}`;
        } else {
            return `[ERROR] Archivo '${nombre}' no encontrado.`;
        }
    }

    /**
     * Función interna que simula crear/escribir un archivo
     */
    function escribirArchivo(nombre, contenido) {
        sistemaArchivos[nombre] = contenido;
        return `[ESCRITO] Archivo '${nombre}' creado/actualizado con éxito.`;
    }

    /**
     * Función interna que simula eliminar un archivo
     */
    function eliminarArchivo(nombre) {
        if (sistemaArchivos.hasOwnProperty(nombre)) {
            delete sistemaArchivos[nombre];
            return `[ELIMINADO] Archivo '${nombre}' borrado del sistema.`;
        } else {
            return `[AVISO] Archivo '${nombre}' no existía.`;
        }
    }
    
    console.log("--- Manipulador de Archivos ---");
    
    // 1. Lectura
    console.log(leerArchivo("readme.txt"));

    // 2. Escritura (Creación de un nuevo archivo)
    console.log(escribirArchivo("reporte.csv", "Fecha,Ventas\n2025-01-01,1500"));

    // 3. Verificación de lectura del nuevo archivo
    console.log(leerArchivo("reporte.csv"));
    
    // 4. Eliminación
    console.log(eliminarArchivo("data.json"));
    
    console.log(`Estado final del sistema: ${Object.keys(sistemaArchivos).join(", ")}`);
}

// Para ejecutar:
// manipuladorArchivos();