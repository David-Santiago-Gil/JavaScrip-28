/**
 * 100. Sistema de Autenticación
 * Simula el login verificando usuario y contraseña contra valores predefinidos.
 * Retorna un objeto con el estado del login (éxito o error).
 */
function autenticarUsuario(usuario, contrasena) {
    // Valores de autenticación predefinidos (simulación de una base de datos)
    const USUARIO_VALIDO = "admin";
    const CONTRASENA_VALIDA = "123456"; 

    // 1. Verificar si los campos están vacíos
    if (!usuario || !contrasena) {
        return { 
            exito: false, 
            mensaje: "El usuario y la contraseña no pueden estar vacíos."
        };
    }

    // 2. Verificar credenciales
    if (usuario === USUARIO_VALIDO && contrasena === CONTRASENA_VALIDA) {
        return { 
            exito: true, 
            mensaje: `¡Bienvenido, ${usuario}! Autenticación exitosa.`
        };
    } else if (usuario !== USUARIO_VALIDO) {
        return { 
            exito: false, 
            mensaje: "Usuario no encontrado."
        };
    } else {
        return { 
            exito: false, 
            mensaje: "Contraseña incorrecta."
        };
    }
}

// Para ejecutar:
console.log("\n--- Sistema de Autenticación ---");

// Caso 1: Credenciales válidas
const login1 = autenticarUsuario("admin", "123456");
console.log(`Login 1: ${login1.mensaje}`); // Output: ¡Bienvenido, admin!...

// Caso 2: Contraseña incorrecta
const login2 = autenticarUsuario("admin", "passerrada");
console.log(`Login 2: ${login2.mensaje}`); // Output: Contraseña incorrecta.

// Caso 3: Usuario incorrecto
const login3 = autenticarUsuario("usuarioX", "123456");
console.log(`Login 3: ${login3.mensaje}`); // Output: Usuario no encontrado.