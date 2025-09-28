/**
 * 3. Mayor de Tres Números
 * Encuentra el mayor de tres números.
 */
function mayorDeTres() {
    const a = parseFloat(prompt("Ingresa el primer número (A):"));
    const b = parseFloat(prompt("Ingresa el segundo número (B):"));
    const c = parseFloat(prompt("Ingresa el tercer número (C):"));

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        console.log("Por favor, ingresa tres números válidos.");
        return;
    }

    let mayor;

    // Usando if-else anidados para determinar el mayor
    if (a >= b && a >= c) {
        mayor = a;
    } else if (b >= a && b >= c) {
        mayor = b;
    } else {
        mayor = c;
    }

    console.log(`Los números ingresados son: A=${a}, B=${b}, C=${c}`);
    console.log(`El número mayor es: ${mayor}`);
    
    // NOTA: Una forma más compacta en JS sería Math.max(a, b, c);
}

// Para ejecutar:
// mayorDeTres();