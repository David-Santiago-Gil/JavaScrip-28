/**
 * 22. Día de la Semana
 * Muestra el nombre del día según un número (1=Domingo, 7=Sábado).
 */
function diaDeLaSemana() {
    const numeroDia = parseInt(prompt("Ingresa un número del día de la semana (1 al 7):"));

    if (isNaN(numeroDia) || numeroDia < 1 || numeroDia > 7) {
        console.log("Entrada inválida. Por favor, ingresa un número del 1 al 7.");
        return;
    }

    let nombreDia;

    // Usamos switch para mapear el número al nombre
    switch (numeroDia) {
        case 1:
            nombreDia = "Domingo";
            break;
        case 2:
            nombreDia = "Lunes";
            break;
        case 3:
            nombreDia = "Martes";
            break;
        case 4:
            nombreDia = "Miércoles";
            break;
        case 5:
            nombreDia = "Jueves";
            break;
        case 6:
            nombreDia = "Viernes";
            break;
        case 7:
            nombreDia = "Sábado";
            break;
    }

    console.log(`El número ${numeroDia} corresponde a: ${nombreDia}.`);
}

// Para ejecutar:
// diaDeLaSemana();