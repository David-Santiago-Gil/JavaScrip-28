/**
 * 7. Validación de Contraseña
 * Verifica si una contraseña tiene al menos 8 caracteres.
 */
function validarContrasena() {
    const contrasena = prompt("Ingresa una contraseña:");
    
    // Usamos la propiedad 'length' para obtener la longitud del string.
    if (contrasena === null) {
        console.log("Operación cancelada. No se ingresó ninguna contraseña.");
        return;
    }
    
    if (contrasena.length >= 8) {
        console.log("✅ Contraseña Válida: La contraseña tiene 8 o más caracteres.");
    } else {
        console.log(`❌ Contraseña Inválida: La contraseña tiene solo ${contrasena.length} caracteres. Debe tener al menos 8.`);
    }
}

// Para ejecutar:
// validarContrasena();