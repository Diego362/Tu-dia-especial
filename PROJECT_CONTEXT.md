# Tu día especial — Contexto del proyecto

**Última actualización:** 12 de diciembre de 2026
**Estado:** portada inicial aprobada en escritorio e integrada en `main`. Primera vista de la carta implementada en desarrollo, pendiente de texto, canción y revisión visual.

## 1. Objetivo

Crear una web de regalo de cumpleaños para la novia de Diego, con un componente navideño secundario. Debe sentirse como un álbum artesanal de recuerdos, no como una web comercial. El título es «Tu día especial».

## 2. Entorno y flujo de trabajo

- Windows 11, Visual Studio Code, Git y PowerShell.
- Diego tiene experiencia como desarrollador junior Java backend; explicar frontend paso a paso.
- HTML5, CSS3 y JavaScript nativo. No se requiere Node, Java, Python ni backend para la web actual.
- Repositorio: https://github.com/Diego362/Tu-dia-especial.git
- Ruta local: `C:\Users\DIEGO\Tu-dia-especial`.
- `main`: versiones estables. `local-branch`: desarrollo.
- El usuario confirmó que hizo push y merge de la portada inicial a main. No se ha verificado el repositorio directamente ni la sincronización posterior de ramas.
- Para probar, abrir index.html en el navegador o utilizar Live Server si está instalado. Guardar y refrescar con Ctrl+F5.

```powershell
 git switch local-branch
 git status
 git add .
 git commit -m "Descripción de los cambios"
 git push
```

Integrar en main mediante merge o Pull Request cuando una etapa esté aprobada. No forzar pushes ni borrar ramas. Comprobar estado antes de cambiar de rama. Si hay cambios remotos, sincronizarlos de forma segura.

## 3. Dirección visual aprobada

- Vintage scrapbook: papel marfil, textura suave, fotografías Polaroid, cinta adhesiva, flores secas, eucalipto, estampillas y detalles artesanales.
- Verde es el color favorito de la destinataria. Preferir colores naturales y evitar amarillos intensos.
- Paleta orientativa: marfil `#F2EFE7`, salvia `#D4D7CE`, bosque `#435442`, cobre `#986747`. Fondo lateral con tonos `#D8D3C6`, `#C8C3B5`, `#C0BBAD`.
- Tipografías consideradas: Allura para manuscritos y Cormorant Garamond para textos. La portada actual tiene sus textos integrados en la imagen.
- Mantener continuidad visual entre portada y álbum. El panel de navegación verde oscuro es una propuesta pendiente de aprobación definitiva.

## 4. Portada: implementada y aprobada

La referencia aprobada muestra un sobre marfil grande, carta parcialmente visible, doble marco fino, ornamentos botánicos, sello de cera bronce, dos Polaroid de paisajes y papel de fondo. Textos: «Tu día especial», «Para la persona más increíble que conozco», «Toca el sello para abrir» y una nota «Hecho con todo mi amor».

La portada actual utiliza una imagen completa de proporción 3:2, no capas independientes. El usuario aprobó el resultado final con enredaderas a ambos lados. No modificarlo sin solicitar aprobación.

- `assets/decoraciones/portada.webp`: composición completa.
- `assets/decoraciones/enredadera.png`: una sola imagen transparente que contiene AMBAS enredaderas verticales. No duplicarla ni tratarla como una rama individual.
- El fondo lateral se integra mediante colores beige grisáceos y máscara horizontal suave en la escena. Las enredaderas cubren visualmente la unión.
- El sello es un botón transparente superpuesto al sello de la imagen. Funciona y el usuario confirmó la transición hacia el álbum.
- La apertura actual es expansión y desvanecimiento, no apertura física del sobre.
- La versión móvil todavía no está aprobada ni optimizada.

### Contrato de HTML actual (reconstruido de los cambios conversados)

```html
<main class="portada" id="portada">
    <div class="enredaderas" aria-hidden="true">
        <img src="assets/decoraciones/enredadera.png" alt="">
    </div>
    <div class="escena">
        <img class="imagen-portada" src="assets/decoraciones/portada.webp"
             alt="Tu día especial. Para la persona más increíble que conozco">
        <button class="sello" id="sello" type="button" aria-label="Abrir carta"></button>
    </div>
</main>
<section class="album" id="album" hidden>
    <h1>Tu día especial</h1>
    <p>Bienvenida a nuestros recuerdos.</p>
</section>
```

### CSS y JS relevantes

- `.portada`: contenedor relativo, centrado, altura `100svh`, overflow hidden.
- `.escena`: ancho `min(100%, 150svh)`, aspect-ratio `3 / 2`, flex-shrink 0; máscara horizontal transparente en extremos y opaca aproximadamente entre 5% y 95%.
- `.sello`: absoluto, left 50%, top 63%, width 11%, aspect-ratio 1, translate(-50%, -50%), transparente, cursor pointer.
- `.enredaderas`: absoluto, inset 0, z-index 5, pointer-events none, overflow hidden. Su imagen ocupa 100% de ancho y alto con object-fit fill.
- `[hidden] { display: none !important; }`.
- JS obtiene `portada`, `sello`, `album`; al click deshabilita sello, añade `abriendo` a portada y tras 1500 ms oculta portada y muestra álbum. Respeta prefers-reduced-motion (sin espera si está activado).
- `.portada.abriendo .escena`: expansión desde el sello, opacidad 0; se propuso scale(3) y blur(5px).

**Advertencia:** se añadieron varios bloques CSS sucesivos. Esta descripción no sustituye los archivos reales. Antes de refactorizar o entregar archivos completos, pedir/leer la versión actual para preservar los estilos aprobados.

## 5. Estructura de archivos

```text
Tu-dia-especial/
├── index.html
├── README.md
├── PROJECT_CONTEXT.md  # nuevo documento sugerido
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── assets/
    ├── decoraciones/
    │   ├── portada.webp
    │   ├── enredadera.png
    │   └── otros recursos provisionales
    ├── fotos/
    └── musica/
```

En etapas anteriores se utilizaron `portada-1.jpg`, `portada-2.jpg`, `foto-1.jpg`, `foto-2.jpg`, `papel.jpg`, `sello.png` y recursos botánicos. Su ubicación y existencia actuales no están verificadas. No asumir que están disponibles. No borrar recursos sin revisar referencias.

## 6. Problemas resueltos y aprendizajes

- Imágenes rotas: el HTML esperaba `portada-1.jpg` y los archivos tenían otro nombre. Verificar rutas y nombres exactos, incluyendo extensión y mayúsculas.
- PNG con cuadriculado incorporado: no confundir fondo dibujado con transparencia alfa real.
- Sobre CSS demasiado plano y textura intensa: se optó por una composición gráfica completa para conservar fidelidad.
- Imagen 3:2 en pantalla panorámica: ampliar recortaba el sobre; ajustar proporción dejaba márgenes. Se aprobó la combinación de máscara suave y enredaderas.
- Enredaderas invisibles: se corrigió usando un único PNG de ambos lados a pantalla completa en vez de dos imágenes estrechas.
- Git push sin upstream: resuelto con `git push -u origin local-branch`. No renombrar la rama a main, porque main ya existe.
- Evitar repetir propuestas visuales sin entregar implementación. El usuario prefiere avanzar con código listo para copiar y pegar.

## 7. Carta de cumpleaños y propuesta de álbum

Al pulsar el sello, la portada conserva la expansión y presenta una carta con papel marfil, marco cobre y las enredaderas de la portada. El mensaje provisional está en `.mensaje` en `index.html`; Diego escribirá el texto final.

Para conectar la canción, guardar el archivo en `assets/musica/` y agregar su ruta como atributo `src` del elemento `<audio id="cancion">` en `index.html`. El clic del sello intenta iniciar la reproducción y la carta muestra los controles de audio. Sin una ruta configurada, la carta aparece con el reproductor oculto.

El menú del álbum queda para una etapa posterior. Referencia inicial: fondo de papel envejecido, marco verde bosque, título arriba, carta grande centrada, cuatro Polaroid alrededor, panel de interruptores a la derecha y reproductor inferior.

Construir con HTML/CSS/JS independientes, no como una imagen plana. Mantener la portada intacta y sustituir únicamente el álbum provisional y agregar sus estilos y lógica.

Secciones propuestas (pendientes de confirmación final):

1. Recuerdos — vista inicial con carta central y fotografías.
2. Cartas — mensajes personalizados.
3. Fotos — galería Polaroid.
4. Música — canción elegida por el usuario y controles.
5. Momentos — línea temporal de recuerdos.
6. Sorpresa — contenido final por definir.

Los interruptores deben recordar botones físicos de cámaras vintage, con indicadores de sección activa. Cambiar contenido dentro del mismo álbum sin recargar la página. Mantener un reproductor inferior con play/pausa; la canción concreta no ha sido elegida. Las fotos y textos de las maquetas son provisionales, no datos reales de la pareja.

## 8. Checklist

- [x] Repositorio y entorno local.
- [x] Portada visual de escritorio.
- [x] Enredaderas laterales.
- [x] Sello interactivo y transición.
- [x] Merge de portada inicial a main (confirmado por usuario).
- [ ] Confirmar paleta y secciones definitivas del álbum.
- [ ] Implementar estructura del álbum y carta central.
- [ ] Implementar navegación estilo cámara.
- [ ] Galería y cartas personalizadas.
- [ ] Reproductor con archivo de audio propio.
- [ ] Línea temporal y sorpresa.
- [ ] Adaptación móvil de portada y álbum.
- [ ] Revisar apertura física del sobre si se desea; requeriría recursos separados.
- [ ] Pruebas de navegación, accesibilidad, imágenes, audio y tamaños de pantalla.
- [ ] Limpiar CSS acumulado sin cambiar diseño aprobado.
- [ ] Publicar versión estable mediante GitHub Pages si sigue siendo la opción elegida.

## 9. Publicación y privacidad

GitHub Pages es una opción para alojamiento estático. Configuración prevista: Settings > Pages > Deploy from a branch > main > / (root). URL esperada, no verificada: https://diego362.github.io/Tu-dia-especial/.

Antes de publicar fotografías personales, cartas o datos privados, revisar visibilidad del repositorio y del sitio y contar con permiso de las personas fotografiadas. Un enlace no listado no garantiza privacidad. No guardar credenciales, tokens ni información sensible en el repositorio. No se garantiza alojamiento perpetuo.

## 10. Instrucciones para futuras sesiones

- Leer este documento primero. Continuar desde la última etapa pendiente, no reiniciar el proyecto.
- Pedir los archivos actuales cuando sea necesario conocer su contenido exacto. No afirmar que se inspeccionó GitHub o se ejecutó el código si no ocurrió.
- Mantener diseño aprobado y funcionalidad existente. Proponer cambios visuales importantes antes de aplicarlos.
- Dar instrucciones en español, con rutas exactas y código listo para copiar. Si se piden los tres archivos completos, entregarlos completos preservando lo anterior.
- Distinguir decisiones aprobadas, propuestas y tareas pendientes. No inventar recursos gráficos ni rutas de descarga.
- Cuando se cierre una etapa, actualizar fecha, checklist, decisiones, problemas y próximo paso en este documento. Conservar solo información útil y vigente.

**Punto de reanudación:** incorporar el texto de Diego y la canción elegida, y revisar la carta y la reproducción en escritorio y móvil.
