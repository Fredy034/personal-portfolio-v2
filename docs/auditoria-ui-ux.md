# Auditoría de diseño de sistema y UI/UX

Fecha: 30 de diciembre de 2026 · Versión auditada: `main` en `27769cb` · Solo diagnóstico, sin cambios en el código de la aplicación.

## Estado de la implementación

Fredy aprobó empezar el 29 de diciembre de 2026 y confirmó las tres tareas y el objetivo: conseguir empleo y clientes. El resto del documento describe el sitio **antes** de estos cambios.

| Estado | Hallazgos |
|---|---|
| Resueltos | H01 a H04, H06, H08 a H12, H14 a H19, H21 a H26, H28 a H30, H32 a H34, H36, H38 a H40, H46 |
| Resueltos con otra solución | H13 (4 cursos principales y el resto bajo demanda), H31 (iconos locales), H35 ("Disponible para proyectos" y el detalle en Contacto) |
| Parciales | H05 (botón visible, falta el PDF), H07 (falta el resultado de cada proyecto; rol de MovieVerse por confirmar con Fredy), H20 (cabecera más corta, aún separada en dos bloques), H27 (quedan enlaces de texto de menos de 44 px), H37 (quedan etiquetas en inglés en Recursos), H42, H43 (un solo componente de filtro) y H44 (botones unificados) |
| Pendientes | H41, H45, H47 |

## Alcance y supuestos

**Contexto.** La sección CONTEXTO de la solicitud traía los ejemplos de la plantilla (inventario, bodegueros). No se tomaron como datos. Se trabajó con este **supuesto, por confirmar**:

| Tema | Lo que se usó | Origen |
|---|---|---|
| Qué es | Portafolio personal bilingüe | Hecho: código y README |
| Usuarios | Reclutadores y posibles clientes, en teléfono y escritorio | Supuesto |
| T1 | Ver proyectos y abrir su demo o código | Supuesto |
| T2 | Revisar la experiencia y abrir la hoja de vida completa | Supuesto |
| T3 | Contactar a Fredy | Supuesto |
| Qué no se puede cambiar | Nada está vetado, si el cambio se justifica | Respuesta de Fredy |

**Cómo se probó.** Se ejecutó la versión de producción (`npm run build` y `vite preview`) en Chromium, con el contenido real del repositorio. Se abrieron las 6 pantallas en 375, 768 y 1440 px, en tema claro y oscuro (36 combinaciones), con análisis automático de axe-core. También se recorrió Portafolio con teclado, se probaron menús, filtros y el archivo, y se revisaron 320, 1024, 1280, 1366 y 1920 px.

**Límites de la prueba:**

- Font Awesome no era accesible desde el entorno. Las capturas usan el paquete gratuito 6 de npm; los iconos pueden variar un poco.
- El mapa de Google tampoco cargó. El recuadro negro o vacío de las capturas de Contacto **no es un error del sitio**. Lo dicho sobre el mapa sale solo del código.
- No se abrieron el sitio publicado, la hoja de vida en Neocities ni las demos. No se sabe si esos enlaces funcionan.
- No se probó en Safari, Firefox, teléfonos físicos ni con lector de pantalla.

En la tabla, **[P]** es un hecho comprobado al ejecutar la app, **[C]** sale solo del código y **[S]** contiene una suposición.

## 1. Resumen

### Los 5 problemas más importantes

1. **Los enlaces de los proyectos son invisibles en el teléfono y con teclado (H01).** Los iconos de demo y código solo aparecen al pasar el mouse. En el teléfono están transparentes pero activos: tocar la imagen a la izquierda del centro abre la demo y a la derecha abre GitHub, sin aviso.
2. **El tema claro no se lee bien (H02).** El texto gris tiene contraste 3.7:1, los datos secundarios 2.4:1 y el dorado 1.8:1. El mínimo WCAG AA para texto normal es 4.5:1. Quien tenga su equipo en modo claro ve esta versión por defecto.
3. **La navegación tapa contenido (H03, H04).** En español, el menú cubre parte del título en las 6 pantallas a 1280 px o más (hasta 59 px en "Habilidades"). En 375 px, "Contacto" cae solo a una segunda fila y la barra ocupa 84 px.
4. **La hoja de vida completa está casi escondida (H05).** Es un enlace gris al final de Currículum, a 4257 px de altura en un teléfono: unas cinco pantallas más abajo. Además lleva a otro sitio.
5. **Las tarjetas de proyecto no explican el trabajo de Fredy (H06, H07).** 5 de 6 títulos salen cortados en escritorio, las etiquetas miden 9 px y los textos describen el producto, no el rol, las decisiones ni el resultado.

### Qué funciona bien y debe conservarse

- **Identidad:** el tema oscuro, el acento dorado y las tarjetas forman un estilo reconocible. axe no encontró fallos de contraste de texto en oscuro.
- **Direcciones propias por sección:** los enlaces directos y el botón Atrás están resueltos sin librería (`src/Components/PageContext.jsx:11-44`).
- **Recursos es la mejor pantalla construida:** etiqueta visible, filtros con `aria-pressed`, foco claro, resultados anunciados y estado vacío (`src/Components/Resources/Resources.jsx:35-47`). Conviene usarla como modelo.
- **Textos en primera persona:** "Sobre mí" y "Habilidades" suenan humanos y concretos (`locales/es.json:20-25`).
- **Formulario corto y honesto:** dos campos y una nota que avisa que se abrirá la aplicación de correo (`locales/es.json:75`).
- **Base ligera:** 88 kB de JavaScript y 7 kB de CSS comprimidos. No hubo desborde horizontal en las pantallas y tamaños medidos.
- **Variables de color por tema** ya existentes (`src/index.css:101-155`): permiten corregir el tema claro desde un solo archivo.

## 2. Exploración

### Stack y estructura

| Aspecto | Estado |
|---|---|
| Base | React 18, Vite 6, JavaScript, `prop-types`; sitio estático en Netlify |
| Rutas | Contexto propio con History API; `/portfolio/{about,curriculum,skills,portfolio,resources,contact}` |
| Estado | `useState` por componente; tema e idioma en `localStorage` |
| Datos | Archivos `*Data.js` con textos en ambos idiomas; textos de interfaz en `locales/*.json` |
| Estilos | Un CSS global por componente y variables en `src/index.css` |
| Compartidos | `Sidebar`, `Options`, `Navbar`, `ContactLinks` |
| Calidad | El lint pasa; no hay pruebas ni integración continua en el repositorio |

### Inventario de pantallas

| Pantalla | Contenido | Acción principal |
|---|---|---|
| Sobre mí | Presentación y dos servicios | LinkedIn o correo |
| Currículum | 3 experiencias, 3 estudios, 19 cursos (6 visibles) | Ver currículum completo |
| Habilidades | 10 tarjetas y 19 logos en carrusel | Enlaces a sitios de los fabricantes |
| Portafolio | Llamado a contacto, filtros y 6 proyectos | Demo, código o Figma |
| Archivo (ventana) | 7 proyectos en tabla | Demo |
| Recursos | 27 enlaces, búsqueda y 5 filtros | Abrir recurso |
| Contacto | Mapa, formulario y correo | Enviar mensaje |

### Flujo de las tareas importantes

| Tarea | Recorrido actual en teléfono | Fricción |
|---|---|---|
| T1 Ver un proyecto | Portafolio → pasar cabecera, opciones, llamado y filtro → tocar la tarjeta | La primera imagen empieza hacia los 630 px. Nada indica que la tarjeta se toca ni a dónde lleva. |
| T2 Abrir hoja de vida | Currículum → bajar unas 5 pantallas → "Ver currículum completo" | Sin acceso desde el inicio ni desde Sobre mí. |
| T3 Contactar | Contacto → pasar el mapa → 2 campos → Enviar → se abre el correo → enviar otra vez | El botón promete un envío que aún no ocurre. Si no hay aplicación de correo, no hay respuesta. |

### Capturas

| Archivo | Muestra |
|---|---|
| [01](auditoria-capturas/01-movil-375-oscuro.webp) y [02](auditoria-capturas/02-movil-375-claro.webp) | Las 6 pantallas en 375 px, oscuro y claro |
| [03](auditoria-capturas/03-tableta-768-oscuro.webp) | Las 6 pantallas en 768 px |
| [04](auditoria-capturas/04-escritorio-1440-oscuro.webp) y [05](auditoria-capturas/05-escritorio-1440-claro.webp) | Las 6 pantallas en 1440 px, oscuro y claro |
| [06](auditoria-capturas/06-movil-interacciones.webp) | Tarjeta, menú de idioma, formulario y archivo en 375 px |
| [07](auditoria-capturas/07-archivo-1440.webp), [08](auditoria-capturas/08-foco-tarjeta-1440.webp) | Archivo y foco sobre una tarjeta |
| [09](auditoria-capturas/09-portatil-1024.webp), [10](auditoria-capturas/10-sin-font-awesome.webp), [11](auditoria-capturas/11-recursos-vacio.webp) | 1024 px, sin iconos y búsqueda sin resultados |

## 3. Hallazgos

**Severidad.** Alta: bloquea o desvía una tarea importante, o impide leer. Media: genera confusión o un esfuerzo evitable. Baja: detalle o mantenimiento.
**Esfuerzo.** S: hasta medio día. M: 1 a 2 días. L: 3 días o más. Son estimaciones para una persona que conoce el proyecto.

Las rutas abreviadas parten de `src/Components/`.

### Proyectos (T1)

| ID | Pantalla | Problema | Evidencia | Impacto en el usuario | Sev. | Esf. | Solución |
|---|---|---|---|---|---|---|---|
| H01 | Portafolio | Los enlaces de cada proyecto solo se ven con `:hover`. En pantallas táctiles siguen activos con opacidad 0. Con teclado, el foco rodea un hueco vacío. | [P] `Portfolio/Portfolio.css:141-155`, `Portfolio/Portfolio.jsx:60-67,128-150`; capturas 06 y 08. A 40 px del centro: demo a la izquierda, GitHub a la derecha. | No sabe que hay demo o código, o abre un destino que no eligió. | Alta | S | Mover los enlaces debajo de la descripción, siempre visibles y con texto: "Ver demo", "Ver código". Quitar el clic de la tarjeta completa. |
| H06 | Portafolio | 5 de 6 títulos se cortan a 1440 px, porque comparten una línea con la fecha y tienen `nowrap`. Fecha y etiquetas miden 9 px. | [P] `Portfolio/Portfolio.css:187-217,236`; captura 04. | Lee "Landing Page …" o "Paws Inn - Hot…" y no puede comparar proyectos. | Alta | S | Permitir dos líneas, bajar el año a su propia línea y usar 12 px como mínimo. |
| H07 | Portafolio | Las descripciones cuentan qué es el producto, no qué hizo Fredy. MovieVerse se presenta como "aplicación de películas líder" sin respaldo. El origen (`made`) existe, pero no aparece en la tarjeta. | [C] `Portfolio/portfolioData.js:43-46,103-106,144-147`. | [S] Un reclutador no distingue el aporte personal en proyectos grupales. | Alta | M | Tres datos por proyecto: problema, rol y resultado. Mostrar "Personal" o "Universitario". |
| H08 | Portafolio | Paws Inn no tiene demo y tocar la tarjeta no hace nada. "App de Code Journey" y su landing abren la misma dirección. | [P] Paws Inn tiene un solo enlace; [C] `Portfolio/Portfolio.jsx:62`, `Portfolio/portfolioData.js:31,61,111`. | Espera ver la app y llega a una página promocional, o no pasa nada. | Media | S | Rotular el destino real: "Ver landing" y "Ver código (sin demo)". Evaluar unir los dos Code Journey. |
| H09 | Archivo | El botón que lo abre es un `div`: no recibe foco. La ventana no toma el foco, no cierra con Escape, no se anuncia como diálogo y su botón de cierre no tiene nombre. | [P] `Portfolio/Portfolio.jsx:174-184`; ausente en el recorrido con Tab; tras Escape siguió abierta. | Con teclado es imposible ver los 7 proyectos del archivo. | Alta | M | Usar `<button>` y `<dialog>` nativo con `showModal()`: resuelve foco, Escape y fondo sin librería. |
| H10 | Archivo | "Todos mis proyectos" muestra 7 y excluye los 6 destacados. La columna "Hecho en" contiene "Desafío Universitario". | [P] captura 07; `locales/es.json:48,51`; `Portfolio/Portfolio.jsx:200`. | Cree que ve la lista completa y no aparece Monity. | Media | S | Título "Archivo de proyectos" y columna "Tipo", o incluir los 13. |
| H11 | Portafolio | El llamado "¿Tienes algún proyecto en mente?" va antes de los proyectos. | [P] `Portfolio/Portfolio.jsx:76-83`; captura 01. | Pide contacto antes de mostrar pruebas y retrasa la tarea principal. | Media | S | Llevarlo al final de la lista. |

### Hoja de vida y habilidades (T2)

| ID | Pantalla | Problema | Evidencia | Impacto en el usuario | Sev. | Esf. | Solución |
|---|---|---|---|---|---|---|---|
| H05 | Currículum | El enlace a la hoja de vida completa está al final, en gris y con 24 px de alto. Lleva a otro dominio, sin PDF. | [P] posición 4257 px en 375 px; `Curriculum/Curriculum.jsx:186-196`. | Quien busca la hoja de vida puede irse sin encontrarla ni guardarla. | Alta | S | Botón "Descargar hoja de vida (PDF)" junto al título y en Sobre mí. Alojar el PDF en `public/`. |
| H12 | Currículum | El primer logro se muestra como párrafo y los demás como viñetas debajo, aunque son del mismo nivel. | [P] `Curriculum/Curriculum.jsx:68-76`; captura 04. | Parece que los demás logros dependen del primero. | Media | S | Guardar los logros como arreglo y mostrarlos en una sola lista. |
| H13 | Currículum | 19 cursos ocupan más protagonismo que los resultados de la experiencia, y se mezclan .NET, inglés y gestión del tiempo. | [P] `Curriculum/curriculumData.js:166-414`; [S] el peso para el lector. | Más recorrido en el teléfono antes de la hoja de vida. | Baja | S | Mostrar 3 o 4 relacionados con el perfil y dejar el resto en "Ver más". |
| H14 | Habilidades | Las tarjetas definen la tecnología ("Biblioteca de Facebook…") y sus 29 enlaces llevan a sitios de fabricantes. | [P] `Skills/skillsData.js:8-12`, `Skills/Skills.jsx:47-72,86-105`. | No conoce el nivel de Fredy y sale del portafolio. | Media | M | Cambiar definiciones por uso real: "En Postobón, desde 2025" y enlazar a los proyectos propios. |
| H15 | Habilidades | El carrusel muestra logos grises sin nombre. El globo con el nombre está oculto por debajo de 1024 px. | [P] `Skills/Skills.css:133-158,205-210`; captura 04. | En teléfono debe reconocer cada logo de memoria. | Media | S | Lista de etiquetas con icono y nombre visible, sin carrusel. |

### Contacto (T3)

| ID | Pantalla | Problema | Evidencia | Impacto en el usuario | Sev. | Esf. | Solución |
|---|---|---|---|---|---|---|---|
| H16 | Contacto | "Enviar mensaje" no envía: abre el correo. No hay estado posterior ni alternativa si no se abre nada. | [C] `Contact/Contact.jsx:12-19,59-65`. | Puede creer que escribió a Fredy cuando no salió nada. | Alta | S | Mantener `mailto`, que fue decisión de Fredy. Rotular "Abrir en mi correo", agregar "Copiar correo" y un aviso tras pulsar. |
| H17 | Contacto | El mapa (250 px en teléfono, 380 px desde 580 px) va antes del formulario y solo muestra Itagüí, dato que ya está en la barra lateral. | [P] botón a 888 px de altura en 375 px; `Contact/Contact.jsx:26-37`, `Contact/Contact.css:3,111`. | Debe pasar contenido accesorio y cargar un servicio externo. | Media | S | Quitar el mapa o ponerlo después del formulario. |
| H18 | Contacto | El campo se pone rojo apenas recibe el foco, antes de escribir. No hay etiqueta visible, solo texto de ejemplo. | [P] `Contact/Contact.css:57-59`, `Contact/Contact.jsx:42-58`; captura 06. | Parece un error sin haberlo cometido; al escribir se pierde qué pide el campo. | Media | S | Etiquetas visibles y `:user-invalid` en lugar de `:focus:invalid`, con mensaje en texto. |
| H19 | Sobre mí, Portafolio | "LinkedIn" y "Correo electrónico" tienen el mismo peso y ningún enlace lleva a la sección Contacto. | [P] `ContactLinks.jsx:8-15`; captura 01. | No hay una acción principal clara. | Media | S | Una acción principal "Escríbeme" y LinkedIn como secundaria. |

### Navegación, jerarquía y respuesta a pantallas

| ID | Pantalla | Problema | Evidencia | Impacto en el usuario | Sev. | Esf. | Solución |
|---|---|---|---|---|---|---|---|
| H03 | Todas, escritorio en español | El menú, en posición absoluta, cubre el título. A 1440 px tapa 49 px de "Currículum" y 59 px de "Habilidades". En inglés no ocurre. | [P] medido en 1024, 1280, 1366, 1440 y 1920 px; `Navbar/Navbar.css:56-71`; captura 04. | El título aparece cortado en todas las pantallas; se percibe como un error. | Alta | S | Poner el menú en el flujo normal, en su propia fila sobre el título. |
| H04 | Todas, 375 px | Seis enlaces no caben: "Contacto" baja a otra fila. El texto mide 11 px y cada botón 41 px de alto. | [P] barra de 84 px en 320 y 375 px; `Navbar/Navbar.css:13-25`; captura 01. | Pierde un 10 % de la pantalla y la acción de contacto parece descolgada. | Alta | M | Cinco destinos con icono y texto en una fila; llevar Recursos a un enlace secundario. |
| H20 | Todas, menos de 1250 px | Perfil y opciones van antes del contenido en cada sección. El título empieza a 254 px en teléfono y a 417 px en 768 y 1024 px. | [P] `App.css:182-218`, `Options/Options.css:57-64`; capturas 01, 03 y 09. | En un portátil de 1024×768, más de la mitad de la pantalla no es contenido. | Media | M | Cabecera compacta: foto, nombre, tema e idioma en una fila. Perfil completo solo en Sobre mí. |
| H21 | Todas | El cambio de sección no actualiza el título de la pestaña ni mueve el foco. La opción actual no usa `aria-current`. | [P] título igual en Portafolio y Habilidades; `Navbar/Navbar.jsx:18-33`. | Historial y pestañas indistinguibles; un lector de pantalla no anuncia el cambio. | Media | S | Actualizar `document.title`, enfocar el `h2` y marcar `aria-current="page"`. |
| H22 | Todas | Las secciones son botones, no enlaces. | [P] `Navbar/Navbar.jsx:28-33`. | No se puede abrir en otra pestaña ni copiar el enlace desde el menú. | Baja | S | Usar `<a href>` e interceptar solo el clic simple. |

### Accesibilidad y estados

| ID | Pantalla | Problema | Evidencia | Impacto en el usuario | Sev. | Esf. | Solución |
|---|---|---|---|---|---|---|---|
| H02 | Todas, tema claro | Contraste sobre el fondo de tarjeta: gris 3.7:1, gris al 70 % 2.4:1, dorado 1.8:1, dorado de fechas 1.6:1. Las etiquetas de proyectos tienen entre 1.3 y 2.1:1. | [P] axe: 11 fallos en Sobre mí, 55 en Currículum y 100 en Recursos a 375 px; `src/index.css:41-51`; capturas 02 y 05. | Fechas, opción activa, enlaces y etiquetas son difíciles o imposibles de leer. | Alta | S | Gris a `hsl(0, 0%, 36%)` (5.1:1), sin versión al 70 % para texto. Dorado de texto a `hsl(45, 100%, 22%)` (5.4:1), con el dorado vivo solo como adorno. |
| H23 | Barra lateral, menos de 1250 px | Los contactos ocultos siguen recibiendo foco. El CSS usa `.sidebar-info_more` y el componente `sidebar_info-more`. | [P] Tab entra en correo, LinkedIn y GitHub con el panel cerrado; `Sidebar/Sidebar.jsx:65`, `Sidebar/Sidebar.css:125-133`. | El foco entra en un panel recortado y desplaza su contenido. | Alta | S | Corregir el nombre de la clase y agregar `aria-expanded` al botón. |
| H24 | Portafolio y Opciones, teléfono | Los menús propios no cierran con Escape ni al tocar fuera, y no exponen su estado. | [P] ambos casos probados en el de idioma; `Options/Options.jsx:98-120`, `Portfolio/Portfolio.jsx:97-119`. | El menú queda abierto sobre el contenido. | Media | S | Reemplazarlos por `<select>` nativo; el idioma puede ser un botón "ES / EN". |
| H25 | Todas | El documento siempre declara `lang="en"`. Varias etiquetas para lector de pantalla están solo en inglés, y una mezcla idiomas: "Toggle Mostrar Contactos". | [P] sin cambio al elegir español; `index.html:2`, `Sidebar/Sidebar.jsx:60,80,96`, `Options/Options.jsx:83`. | Un lector de pantalla pronuncia el español como inglés. | Media | S | Actualizar `documentElement.lang` y mover esas etiquetas a `locales`. |
| H26 | Todas | Los campos de Contacto quitan el contorno de foco. En el teléfono, la barra fija tapa elementos enfocados. | [P] `Contact/Contact.css:38`; en el recorrido con Tab, enlaces enfocados a 762 px quedan bajo la barra, que empieza en 728 px. | Con teclado pierde de vista dónde está. | Media | S | Extender el estilo `:focus-visible` de Recursos y usar `scroll-padding-bottom`. |
| H27 | Todas, táctil | Áreas pequeñas: iconos sociales de 13×23 y 15×23 px, filtros de Recursos de 30 px y botón de contactos de 33×40 px. | [P] medido en 375 px; `Sidebar/Sidebar.css:170-173`, `Resources/Resources.css:25-32`. | Es fácil fallar al tocar LinkedIn o GitHub. | Media | S | Área mínima de 44×44 px con relleno, sin agrandar el icono. |
| H28 | Currículum, Habilidades, Portafolio | Listas con enlaces como hijos directos y títulos que saltan de `h2` a `h4` o de `h3` a `h5`. | [P] reglas `list` y `heading-order` de axe; `Skills/Skills.jsx:46-55`, `Curriculum/Curriculum.jsx:150-158`, `Portfolio/Portfolio.jsx:156`. | La estructura anunciada es incorrecta. | Baja | S | Envolver en `<li>` y usar niveles consecutivos; la fecha no debe ser título. |
| H29 | Todas | Las animaciones ignoran la preferencia de reducir movimiento; el punto de disponibilidad late sin fin. | [P] sigue activa con `prefers-reduced-motion`; `Sidebar/Sidebar.css:79,92`, `App.css:48`. | Molesta a personas sensibles al movimiento. | Baja | S | Agregar una regla global de movimiento reducido. |

### Rendimiento percibido y primera carga

| ID | Pantalla | Problema | Evidencia | Impacto en el usuario | Sev. | Esf. | Solución |
|---|---|---|---|---|---|---|---|
| H30 | Portafolio | Las 6 imágenes suman 953 kB y llegan a 2000 px de ancho para tarjetas de unos 270 a 320 px. | [P] `public/images/thumbnails/`; `movieverse_lp.jpg` pesa 306 kB. | Las tarjetas tardan más en datos móviles. | Media | S | WebP de unos 800 px, con `width` y `height`. |
| H31 | Todas | Los iconos dependen de un servicio externo. Si no carga, el botón de tema y el de contactos quedan vacíos. Ionicons se descarga y no se usa. | [P] captura 10; `index.html:28-32`; no hay `<ion-icon>` en los componentes. | Botones sin significado con red lenta o bloqueadores. | Media | M | Quitar Ionicons ya. Llevar los iconos usados a SVG locales. |
| H32 | Todas | El tema se aplica después de iniciar React. Antes, la página no tiene fondo de tema. | [P] sin `data-theme` al bloquear el script; `Options/Options.jsx:74-79`. | Posible destello blanco en modo oscuro. | Media | S | Un script breve en `index.html` que fije el tema antes de pintar. |
| H33 | Todas | La primera visita abre siempre en inglés, aunque el navegador esté en español. | [C] `services/i18next.js:6-16`. | [S] Un visitante colombiano debe buscar el selector. | Media | S | Usar `navigator.language` si no hay preferencia guardada. |
| H34 | Compartir enlace | No hay metadatos Open Graph y la descripción es genérica y solo en inglés. | [C] `index.html:7-12`. | El enlace compartido puede salir sin imagen ni mensaje. | Media | S | Agregar `og:title`, `og:description`, `og:image` y `og:url`. |

### Textos

| ID | Pantalla | Problema | Evidencia | Impacto en el usuario | Sev. | Esf. | Solución |
|---|---|---|---|---|---|---|---|
| H35 | Barra lateral | "Tiempo limitado" no dice de qué. | [P] `locales/es.json:17`, `App.jsx:17`. | No sabe si puede contactar a Fredy. | Media | S | Según el caso: "Abierto a propuestas" o "Disponible para proyectos pequeños". |
| H36 | Todas en español | `capitalize` pone mayúscula a cada palabra: "¿Tienes Algún Proyecto En Mente?" y "React.Js Wiki". | [P] `App.css:58-64`; capturas 04 y 05. | Se ve como traducción automática y altera nombres. | Media | S | Eliminar `text-transform: capitalize`. |
| H37 | Portafolio, Currículum, Recursos | Con la interfaz en español quedan "Web Development", "Finance", "Browser compatibility" y "by Platzi". | [P] `Portfolio/portfolioData.js:19-27`, `Curriculum/Curriculum.jsx:167`; captura 04. | La experiencia bilingüe parece incompleta. | Baja | S | Traducir categorías, no nombres de tecnologías. |
| H38 | Sobre mí | "Lo que estoy haciendo" muestra textos de agencia ("un rendimiento y una experiencia de usuario óptimos", "interfaces de usuario atractivas") y da a las apps móviles el mismo peso que a la web. | [P] `About/aboutData.js:29-50`; [S] el perfil principal es web empresarial, según la experiencia. | Contradice el tono cercano de la presentación y la experiencia real. | Media | S | Cambiar por 2 o 3 pruebas concretas y un enlace al proyecto más fuerte. |
| H39 | Barra lateral | La fecha de nacimiento está pública entre los datos de contacto. | [P] `Sidebar/sidebarData.js:22-35`. | No ayuda a contactar y expone un dato personal. | Media | S | Quitarla o cambiarla por un dato útil, como zona horaria o idiomas. |
| H40 | Recursos | El vacío dice que no hay coincidencias, pero no ofrece limpiar la búsqueda ni el filtro. | [P] `Resources/Resources.jsx:46-47`; captura 11. | Debe deducir qué está limitando los resultados. | Baja | S | Agregar "Limpiar búsqueda y filtros". |

### Sistema de diseño y arquitectura

| ID | Pantalla | Problema | Evidencia | Impacto en el usuario | Sev. | Esf. | Solución |
|---|---|---|---|---|---|---|---|
| H41 | Todas | Nombres de color por apariencia: `--light-white-1` es negro. Faltan nombres por función. | [C] `src/index.css:46`. | Facilita errores como el contraste de H02 al cambiar un tema. | Media | M | Crear `--text`, `--text-muted`, `--surface`, `--border`, `--accent` y `--accent-text`, y migrar por pantalla. |
| H42 | Todas | Hay 11 radios simples distintos, cerca de 13 separaciones y tamaños fijos de letra fuera de la escala. `--fw-3` se usa y no existe. | [C] `About/About.css:57`, `Skills/Skills.css:72`, `Portfolio/Portfolio.css:214,236,421`. | Pequeñas diferencias entre tarjetas y botones; reglas que no hacen efecto. | Media | M | Escala de espacio (4, 8, 12, 16, 24, 32), tres radios y mínimo de 12 px. Corregir a `--fw-300`. |
| H43 | Portafolio, Opciones, Recursos | Tres diseños para filtrar o elegir: texto, menú y botón con borde. El menú está copiado en dos archivos. | [C] `Options/Options.jsx:86-120`, `Portfolio/Portfolio.jsx:85-119`, `Resources/Resources.jsx:37-43`. | El mismo gesto se aprende tres veces y cada corrección se repite. | Media | M | Un componente `FilterGroup` basado en Recursos. |
| H44 | Todas | Botones y tarjetas no tienen componente: `.button-social`, `.form-btn`, `.archive-btn`, `.resume-btn`, `.service-item` y `.skills-item`. | [C] `Portfolio/Portfolio.css:21,246`, `Contact/Contact.css:60`, `About/About.css:26`, `Skills/Skills.css:18`. | Acciones equivalentes se ven distintas y faltan variantes de estado. | Media | M | `Button` (principal, secundario, texto) y `Card`. |
| H45 | Todas | El CSS es global y cruza pantallas: los filtros de Opciones y los botones de Sobre mí dependen de `Portfolio.css`. `.article-title` se define en varios archivos. | [C] `Portfolio/Portfolio.css:17-81,489-518`, `Curriculum/Curriculum.css:1`, `Skills/Skills.css:1`, `App.css:78`. | Un ajuste en Portafolio puede alterar otra pantalla. | Media | M | Mover lo compartido junto a su componente y usar CSS Modules, que Vite ya incluye. |
| H46 | Todas | La lista de secciones está en dos sitios y la lectura del tema se repite; Habilidades vigila el DOM para enterarse del cambio. | [C] `PageContext.jsx:5-6`, `Navbar/Navbar.jsx:9-16`, `Options/Options.jsx:15-25`, `Skills/Skills.jsx:11-30`. | Riesgo de secciones que no abren o iconos con el tema equivocado. | Baja | S | Un archivo de secciones y un contexto de tema. |
| H47 | Todas | No hay pruebas ni revisión automática, y el README menciona React Router, que no se usa. | [C] sin `.github` ni pruebas; `README.md`. | Los problemas de navegación o accesibilidad pueden volver sin aviso. | Baja | M | Pocas pruebas con Playwright y axe para T1, T2 y T3. |

### Cobertura de estados

| Estado | Situación |
|---|---|
| Carga | Los datos son locales y no necesitan pantalla de carga. Faltan imágenes livianas y tema temprano (H30, H32). |
| Vacío | Recursos lo tiene; mejorar la salida (H40). |
| Error | Faltan alternativas para correo e iconos (H16, H31). |
| Éxito | Contacto no confirma qué ocurrió (H16). |
| Deshabilitado | No hay controles que lo necesiten. |
| Sin permisos | No aplica: el sitio no tiene cuentas. |

## 4. Plan propuesto

### Mejoras rápidas (S)

1. **Tareas principales:** H01, H05, H06, H16, H03.
2. **Lectura y acceso:** H02, H23, H18, H26, H27.
3. **Textos y contenido:** H36, H35, H10, H11, H39, H25.
4. **Primera impresión:** H30, H32, H33, H34 y retirar Ionicons (parte de H31).

Con los puntos 1 y 2 se corrigen 7 de los 10 hallazgos de severidad alta.

### Cambios medianos (M)

1. Archivo accesible (H09) y barra móvil de una fila (H04).
2. Reescribir los proyectos con rol y resultado (H07) y las habilidades con uso real (H14). Requiere información de Fredy.
3. Cabecera compacta por debajo de 1250 px (H20).
4. Iconos locales (H31) y pruebas de las tres tareas (H47).

### Cambios estructurales

1. Variables por función y escalas de espacio, radio y texto (H41, H42).
2. Componentes `Button`, `Card` y `FilterGroup`, con estilos aislados (H43, H44, H45).
3. Páginas de detalle para 2 o 3 proyectos, solo si hay material suficiente.

El esfuerzo conjunto es L. Conviene hacerlo por pantalla, después de las mejoras rápidas.

**No se recomienda** reescribir el sitio ni agregar una librería de componentes, Tailwind o React Router. Hay seis pantallas, las rutas ya funcionan y los problemas se resuelven con HTML nativo y el CSS actual. Migrar costaría rehacer unas 2300 líneas de CSS sin mejorar por sí solo ninguna de las tres tareas.

## 5. Preguntas para Fredy

1. ¿El objetivo principal es conseguir empleo, clientes o ambos? Define la acción principal y el orden del contenido.
2. ¿Qué te molesta hoy del sitio? Esa parte del contexto quedó sin responder.
3. ¿Son correctas las tres tareas supuestas: ver proyectos, abrir la hoja de vida y contactar?
4. ¿Tienes una hoja de vida en PDF, en español e inglés? ¿La página de Neocities está al día?
5. ¿Qué significa hoy "Tiempo limitado"?
6. ¿Cuál fue tu rol en Code Journey y Paws Inn, y qué puedes contar públicamente de tu trabajo en Postobón?
7. ¿Quieres mantener públicas la fecha de nacimiento y la sección Recursos en el menú principal?
8. ¿Tienes datos de visitas? Permitirían confirmar la proporción entre teléfono y escritorio.
