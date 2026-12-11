const portada = document.getElementById("portada");
const sello = document.getElementById("sello");
const album = document.getElementById("album");

sello.addEventListener("click", () => {

    sello.disabled = true;

    portada.classList.add("abriendo");

    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    setTimeout(() => {

        portada.hidden = true;
        album.hidden = false;

    }, reducirMovimiento ? 0 : 1500);

});