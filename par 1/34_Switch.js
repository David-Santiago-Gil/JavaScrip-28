/**
 * 34. Sistema de Acceso
 * Valida el acceso según un nivel de usuario (Admin, Editor, Invitado).
 */
function sistemaAcceso() {
    const nivelAcceso = prompt("Ingresa tu nivel de acceso ('A' Admin, 'E' Editor, 'I' Invitado):").toUpperCase();

    let mensajeAcceso;

    switch (nivelAcceso) {
        case 'A':
            mensajeAcceso = "Acceso TOTAL: Puedes leer, escribir y eliminar archivos. Eres el administrador.";
            break;
        case 'E':
            mensajeAcceso = "Acceso PARCIAL: Puedes leer y editar la mayoría de los archivos.";
            break;
        case 'I':
            mensajeAcceso = "Acceso LIMITADO: Solo puedes ver contenido público (solo lectura).";
            break;
        default:
            mensajeAcceso = "Nivel de acceso no reconocido. Acceso denegado.";
            break;
    }

    console.log(`Tu estado de acceso es: ${mensajeAcceso}`);
}

// Para ejecutar:
// sistemaAcceso();