# Tu día especial — Contexto del proyecto

**Última actualización:** 28 de diciembre de 2026

## Objetivo y dirección visual

Tu día especial es un regalo de cumpleaños de Diego para Mili. La experiencia se limita a dos vistas dentro de la misma página. Al abrir el sobre aparece la carta y una flor debajo de la firma permite volver a la portada. Quedan fuera del alcance el álbum, el collage de fotos y la sección Recuerdos.

Conservar la composición de la portada aprobada en escritorio. Las enredaderas solo aparecen en la portada y se desvanecen junto con el sobre. La carta se presenta centrada sobre papel marfil con doble marco y detalles en verde, el color favorito de Mili. Usa Allura para el título y Cormorant Garamond para el mensaje.

## Flujo

1. **Portada.** El sello activa la expansión y el desvanecimiento del sobre. Si se prefiere movimiento reducido, la carta aparece de inmediato.
2. **Carta.** El foco pasa al título «Mili». El texto completo y la firma de Diego se leen en una sola columna. La flor de la esquina inferior izquierda cierra la carta, invierte la transición del sobre y devuelve el foco al sello. Con movimiento reducido el cambio es inmediato.

El reproductor global intenta iniciar la música al cargar la portada. Si el navegador requiere interacción, se puede usar el reproductor o tocar el sello. La canción se repite y el reproductor sigue disponible al leer la carta.

## Archivos y recursos

- `index.html` contiene la portada, la carta y el reproductor.
- `css/styles.css` define los estilos adaptables y las animaciones.
- `js/script.js` controla la apertura y el cierre de la carta y el inicio del audio.
- `assets/decoraciones/portada.webp` contiene la composición de portada en proporción 3:2.
- `assets/decoraciones/enredadera.png` contiene las dos enredaderas en una imagen transparente.
- `assets/musica/musica.mp3` es la canción de fondo.

## Desarrollo y próximos pasos

- El proyecto usa HTML, CSS y JavaScript nativo. Para probarlo, abrir `index.html` en el navegador o usar Live Server si está instalado. Allura y Cormorant Garamond se cargan desde Google Fonts cuando hay conexión.
- El repositorio se trabaja en Windows con VS Code, PowerShell y Git. Revisar `git status --short --branch` antes de cambiar de rama. Usar `local-branch` para desarrollo y `main` para versiones aprobadas. [Repositorio](https://github.com/Diego362/Tu-dia-especial)
- Pendiente: revisar la adaptación móvil de la portada y validar la lectura de la carta, el uso del teclado y el audio en navegadores de escritorio y móvil.
- Si se decide publicar en GitHub Pages, revisar antes la visibilidad de la carta. La publicación está pendiente de verificación.
