const portada = document.getElementById("portada");
const sello = document.getElementById("sello");
const carta = document.getElementById("carta");
const tituloCarta = document.getElementById("titulo-carta");
const recuerdos = document.getElementById("recuerdos");
const tituloRecuerdos = document.getElementById("titulo-recuerdos");
const irRecuerdos = document.getElementById("ir-recuerdos");
const volverCarta = document.getElementById("volver-carta");
const reproductor = document.getElementById("reproductor");
const cancion = document.getElementById("cancion");
const estadoMusica = document.getElementById("estado-musica");
const hayCancion = Boolean(cancion.getAttribute("src")?.trim());
let musicaIniciada = false;

cancion.addEventListener("playing", () => {
    musicaIniciada = true;
    estadoMusica.textContent = "";
});

cancion.addEventListener("error", () => {
    estadoMusica.textContent = "No se pudo cargar la canción.";
});

function iniciarMusica() {
    cancion.play().catch((error) => {
        if (error.name === "AbortError") {
            return;
        }
        estadoMusica.textContent = error.name === "NotAllowedError"
            ? "Pulsa reproducir para escuchar la canción."
            : "No se pudo reproducir la canción.";
    });
}

if (hayCancion) {
    reproductor.hidden = false;
    iniciarMusica();
}

irRecuerdos.addEventListener("click", () => {
    carta.hidden = true;
    recuerdos.hidden = false;
    tituloRecuerdos.focus({ preventScroll: true });
    window.scrollTo(0, 0);
});

volverCarta.addEventListener("click", () => {
    recuerdos.hidden = true;
    carta.hidden = false;
    irRecuerdos.focus({ preventScroll: true });
    window.scrollTo(0, 0);
});

sello.addEventListener("click", () => {
    sello.disabled = true;
    portada.classList.add("abriendo");

    if (hayCancion && !musicaIniciada) {
        iniciarMusica();
    }

    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const mostrarCarta = () => {
        portada.hidden = true;
        carta.hidden = false;
        tituloCarta.focus({ preventScroll: true });
        window.scrollTo(0, 0);
    };

    if (reducirMovimiento) {
        mostrarCarta();
    } else {
        setTimeout(mostrarCarta, 1500);
    }
});
