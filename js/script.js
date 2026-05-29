// Lista de invitados ordenada alfabéticamente
const invitados = [
    "Ana",
    "Andrés",
    "Carlos",
    "Daniel",
    "Diana",
    "Fernando",
    "Gabriela",
    "Hugo"
];

document.getElementById("buscarBtn").addEventListener("click", () => {

    let salida = "LISTA DE INVITADOS:\n";
    salida += invitados.join(", ");

    console.log("Lista de invitados:", invitados);

    // 1. Punteros
    let puntero1 = 0;
    let puntero2 = 1;

    let parejaEncontrada = false;

    // 2. Recorrer el arreglo
    while (puntero2 < invitados.length) {

        let inicial1 = invitados[puntero1][0];
        let inicial2 = invitados[puntero2][0];

        console.log(
            `Comparando ${invitados[puntero1]} con ${invitados[puntero2]}`
        );

        // 3. Verificar si coinciden
        if (inicial1 === inicial2) {

            salida += "\n\nPRIMER PAR ENCONTRADO:\n";
            salida += `${invitados[puntero1]} y ${invitados[puntero2]}`;

            console.log(
                "Pareja encontrada:",
                invitados[puntero1],
                invitados[puntero2]
            );

            parejaEncontrada = true;

            break;
        }

        // 4. Avanzar punteros
        puntero1++;
        puntero2++;
    }

    // 5. Si no se encontró ningún par
    if (!parejaEncontrada) {

        salida += "\n\nNo se encontró ningún par compatible.";

        console.log("No se encontró ningún par.");
    }

    // Mostrar resultado en pantalla
    document.getElementById("salida").textContent = salida;
});