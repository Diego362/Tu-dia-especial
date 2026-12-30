const portada = document.getElementById("portada");
const sello = document.getElementById("sello");
const carta = document.getElementById("carta");
const tituloCarta = document.getElementById("titulo-carta");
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

const flor = document.getElementById("cerrar-carta");
const escena = portada.querySelector(".escena");

function esperarAnimaciones(elemento) {
    return Promise.allSettled(elemento.getAnimations().map(animacion => animacion.finished));
}

sello.addEventListener("click", async () => {
    sello.disabled = true;
    portada.classList.add("abriendo");

    if (hayCancion && !musicaIniciada) {
        iniciarMusica();
    }

    await esperarAnimaciones(escena);
    portada.hidden = true;
    carta.hidden = false;
    window.scrollTo(0, 0);
    tituloCarta.focus({ preventScroll: true });
});

flor.addEventListener("click", async () => {
    flor.disabled = true;
    carta.classList.add("cerrando");
    await esperarAnimaciones(carta);

    carta.hidden = true;
    carta.classList.remove("cerrando");
    flor.disabled = false;
    portada.hidden = false;
    window.scrollTo(0, 0);

    // Aplicar el estado ampliado antes de invertir la transición del sobre. Test comment
    escena.getBoundingClientRect();
    portada.classList.remove("abriendo");
    await esperarAnimaciones(escena);
    sello.disabled = false;
    sello.focus({ preventScroll: true });
});
