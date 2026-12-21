# Sistema de diseño

Autoridad de color, tipografía y componentes del sitio. Si este documento y el código no coinciden, **manda el código**: los valores viven en `src/index.css` y aquí solo se describen. Antes de usar un valor, comprobarlo ahí.

**Fuente:** el sitio ya construido (decidido el 2026-10-06). `design_system.md` y `design_system_v2.md`, en la raíz del repo, quedan como histórico y no se consultan.

Creado el 2026-10-06 leyendo `src/index.css`.

> **Rediseño FEAT-68 (decidido con Carlos el 2026-12-21).** Desde la US R1 este documento describe el sistema nuevo, «Producto al frente»: letra Plus Jakarta Sans, botones en píldora, resaltado de marcador, etiquetas flotantes, radios grandes y sombras. **Los colores no cambiaron.** Las pantallas que ya existían adoptan los componentes nuevos en su propio rediseño (FEAT-68, decisión 11); mientras tanto conservan sus estilos. Detalle y decisiones en `docs/features/FEAT-68-rediseno.md`.

---

## Dirección visual

«Producto al frente» (FEAT-68, decisión 2): la app se muestra trabajando —el celular con las cartas, la demo de la IA, el juego— sobre fondo crema, con títulos grandes y pesados, palabras clave resaltadas como con marcador, bloques de color con esquinas muy redondas y algunos contornos café con sombra dura. Divertida pero limpia: nada de banderitas ni adornos que parezcan hechos con IA. Referencia aprobada: `docs/features/FEAT-68-propuesta-inicio.html`.

## Tokens

Todos están definidos como variables en `:root`, en `src/index.css`. Se usan con `var(--nombre)`.

### Color

| Token | Valor | Uso |
|---|---|---|
| `--color-primary` | `#ea580c` | Color principal: botones y acentos principales |
| `--color-primary-dark` | `#c2410c` | Primario al pasar el cursor o presionar |
| `--color-primary-light` | `#fb923c` | Primario suave |
| `--color-primary-lighter` | `#fdba74` | Fondos y bordes de énfasis |
| `--color-primary-lightest` | `#ffedd5` | Fondos muy suaves |
| `--color-secondary` | `#2dd4bf` | Color secundario (turquesa) |
| `--color-secondary-dark` | `#14b8a6` | Secundario al pasar el cursor |
| `--color-secondary-light` | `#99f6e4` | Secundario suave |
| `--color-accent` | `#fcd34d` | Acento (amarillo) |
| `--color-accent-light` | `#fde68a` | Acento suave |
| `--color-bg-base` | `#fffbf7` | Fondo general de la página |
| `--color-bg-surface` | `#ffffff` | Tarjetas y ventanas |
| `--color-bg-subtle` | `#fff7ed` | Secciones destacadas |
| `--color-bg-tertiary` | `#f3f4f6` | Fondos neutros |
| `--color-text-main` | `#431407` | Texto principal |
| `--color-text-muted` | `#78350f` | Texto secundario |
| `--color-text-inverted` | `#ffffff` | Texto sobre color |
| `--color-border` | `#e5e7eb` | Bordes |
| `--color-border-dark` | `#d1d5db` | Bordes marcados |
| `--color-card-cream` | `#f4ead4` | Margen crema de una carta dibujada por el sitio (FEAT-32) |
| `--color-card-ink` | `#14100a` | Marco, ícono y contorno de letra de esa carta (FEAT-32). En el inicio rediseñado, también el cuerpo de los celulares dibujados (FEAT-68) |
| `--color-card-pink` | `#e8a3b8` | Fondo de carta de ocasión: rosa (FEAT-32) |
| `--color-card-blue` | `#93c5fd` | Fondo de carta de ocasión: azul (FEAT-32) |
| `--color-card-lilac` | `#c4b5fd` | Fondo de carta de ocasión: lila (FEAT-32). En el inicio rediseñado, fondo de la sección de IA (FEAT-68) |
| `--color-board-cell-1` a `-8` | `#fde68a`, `#fecaca`, `#bfdbfe`, `#bbf7d0`, `#e9d5ff`, `#fed7aa`, `#a5f3fc`, `#fbcfe8` | Casillas de los tableritos de las jugadas en «¿Cómo se juega?» (FEAT-33). Solo para eso. |
| `--color-bean-light`, `--color-bean-dark` | `#a16207`, `#5b2a0a` | El frijol que marca una casilla en esos tableritos (FEAT-33) |
| `--color-paper-cream` | `#fbf3e2` | Papel de la hoja de lotería dibujada en «¿Qué es la lotería?» (FEAT-33) |
| `--color-danger` | `#dc2626` | Peligro: borrar o vaciar. Es el rojo que el sitio ya usaba escrito a mano; el código nuevo lo toma de aquí (FEAT-34) |
| `--color-ai` | `#7c3aed` | Inteligencia artificial: botones y etiquetas de transformar con IA (FEAT-34) |
| `--color-season` | `#6d28d9` | Temporada: texto de las etiquetas de la temática y del modo en el detalle de una lotería temática (FEAT-37) |
| `--color-season-light` | `#ede9fe` | Temporada: fondo de esas etiquetas (FEAT-37) |

`--color-bg-primary` y `--color-bg-secondary` son alias de `--color-bg-surface` y `--color-bg-base`.

### Tipografía

| Token | Valor |
|---|---|
| `--font-display` | `'Plus Jakarta Sans', system-ui, sans-serif` |
| `--font-body` | `'Plus Jakarta Sans', system-ui, sans-serif` |

Una sola familia, Plus Jakarta Sans, cargada desde Google Fonts en `index.html` con pesos de 400 a 800 (FEAT-68, decisión 7). El texto normal va en 500. No hay tokens de tamaño de letra: cada componente define los suyos.

Pauta para pantallas rediseñadas (tomada de la propuesta aprobada): títulos en 800 con letra apretada (`letter-spacing` entre −0.03em y −0.045em) e interlineado cercano a 1; texto de apoyo en 500 con `--color-text-muted`.

### La carta impresa no es parte del sitio

La carta de lotería que el sitio produce tiene su propio aspecto, que no usa estos tokens: margen crema `#F4EAD4`, marco y contorno de letra `#14100A`, nombre en blanco y letra Arvo Bold (guardada en `src/fonts/`, con su licencia OFL). Esos valores viven en `src/services/cardCompose/constants.ts` y solo se usan para componer la imagen de la carta; no se usan en botones, textos ni pantallas del sitio (FEAT-29, decisión 9).

**Excepción (2026-10-10, FEAT-32, decisión 4):** las seis cartas de «Perfecta para cualquier ocasión», en la página de inicio, sí usan ese aspecto, porque son cartas decorativas dibujadas con HTML y CSS. Para eso existen los tokens `--color-card-*` de la tabla de color y la letra Arvo Bold declarada en `LandingOccasions.css` con el mismo archivo de `src/fonts/`. Fuera de cartas decorativas la regla sigue igual: ese aspecto no se usa en botones, textos ni pantallas.

### Espaciado, radios y sombras

| Token | Valor | Uso |
|---|---|---|
| `--spacing-xs` | `0.25rem` | |
| `--spacing-sm` | `0.5rem` | |
| `--spacing-md` | `1rem` | |
| `--spacing-lg` | `1.5rem` | |
| `--spacing-xl` | `3rem` | |
| `--radius-sm` | `8px` | |
| `--radius-md` | `16px` | |
| `--radius-lg` | `24px` | |
| `--radius-xl` | `28px` | Tarjetas grandes del rediseño (FEAT-68) |
| `--radius-2xl` | `40px` | Bloques de sección de color (FEAT-68) |
| `--radius-full` | `999px` | Botones y etiquetas en píldora |
| `--shadow-sm` | `0 2px 4px rgba(234, 88, 12, 0.08)` | |
| `--shadow-md` | `0 4px 12px -2px rgba(234, 88, 12, 0.12)` | |
| `--shadow-lg` | `0 12px 24px -6px rgba(234, 88, 12, 0.15)` | |
| `--shadow-float` | `0 18px 40px -8px rgba(67, 20, 7, 0.18)` | Etiquetas flotantes y botón al pasar el mouse (FEAT-68) |
| `--shadow-hard` | `8px 8px 0 var(--color-text-main)` | Solo la pieza estrella de cada página: la imagen o abanico del héroe, la demo o el tablero de inicio, la portada del detalle de una temática. Botones, cajas, filtros, etiquetas, ventanas, tarjetas y bloques de texto no la llevan: usan `--color-border` fino y `--shadow-sm`/`--shadow-md`/`--shadow-float`, o solo color de fondo (FEAT-68, decisión 25) |
| `--border-ink` | `2px solid var(--color-text-main)` | Contorno de esa pieza estrella; también como raya divisoria (FEAT-68) |
| `--ease-elastic` | `cubic-bezier(0.68, -0.55, 0.265, 1.55)` | |

El «color tinta» de contornos, sombras duras y botón oscuro es el café del texto, `--color-text-main` (FEAT-68, decisión 13).

## Componentes

### Componentes base del rediseño (FEAT-68, US R1)

Viven como clases globales al final de `src/index.css`. Código nuevo o rediseñado los usa en lugar de crear sus propios botones o etiquetas.

| Clase | Qué es | Notas |
|---|---|---|
| `.btn` + `.btn--primary` | Botón principal en píldora | Fondo `--color-primary-dark` y letra blanca, contraste 5.2:1 (decisión 12). Al pasar el mouse sube 2 px y gana `--shadow-float`; no cambia de color. |
| `.btn` + `.btn--dark` | Botón oscuro | Fondo `--color-text-main`, letra blanca. |
| `.btn` + `.btn--light` | Botón blanco con contorno | Fondo blanco, contorno y letra `--color-text-main`. |
| `.btn--small` | Tamaño chico | 44 px de alto (mínimo táctil); para la barra de arriba. |
| `.btn__arrow` | Flecha en círculo dentro del botón | Blanca en botones de color; café en `.btn--light`. |
| `.mk` / `.mk--primary` | Resaltado de marcador detrás de una palabra | Amarillo `--color-accent` con letra café; `--primary` es naranja oscuro con letra blanca. Solo en títulos. |
| `.pill` + `.pill__mark` | Etiqueta en píldora con marca de color | «Gratis · Sin registro y listo para imprimir». |
| `.chip` + `.chip__icon` + `.chip__note` | Etiqueta flotante | Tarjetita con ícono, texto y nota; `.chip--float` la hace flotar (no se mueve si el visitante pidió menos movimiento). |

Todos los botones muestran foco con un contorno café de 3 px y respetan «reducir movimiento».

### Componentes compartidos que ya existían

Cada pantalla trae su propio archivo `.css` junto a su `.tsx`, con clases de la forma `bloque__elemento--variante` (por ejemplo `buy-tokens-page__card-promo`). Los únicos componentes que se reutilizan entre pantallas:

| Componente | Dónde vive | Para qué |
|---|---|---|
| Barra de navegación | `src/components/Navbar/` | Navegación, saldo y menú de usuario |
| Pie de página | `src/components/Footer/` | Pie común |
| Confirmación | `src/components/ConfirmationModal/ConfirmationModal.tsx` | Confirmar acciones que no se deshacen |
| Advertencia | `src/components/ConfirmationModal/WarningModal.tsx` | Avisos y errores |
| Iniciar sesión / Crear cuenta | `src/components/Auth/EmailAuthModal.tsx` | Entrada y registro |
| Cascarón de ventana de cuenta | `src/components/Auth/AuthDialog.tsx` (campos en `AuthFields.tsx`, piezas en `AuthParts.tsx`) | Velo, caja de 420 px y hoja inferior en celular (640 px o menos); lo usan Iniciar sesión / Crear cuenta y Contraseña nueva (FEAT-38), e Invitar a subir fotos (M18, FEAT-56) |
| Selector de modo | `src/components/BoardGenerator/GridModeSelector.tsx` | Clásico o Kids |

Los íconos vienen de `react-icons` (familia `fa`).

**Regla al construir:** antes de crear un botón, campo o ventana, usar los componentes base de arriba o buscar si una pantalla ya tiene uno igual y reutilizarlo. No crear una variante más.

### Contraste

Letra blanca sobre el naranja principal `#ea580c` da 3.6:1 y no alcanza para texto normal: sobre naranja, la letra blanca va en el naranja oscuro `--color-primary-dark` (5.2:1) o el texto es café `--color-text-main`. Medidos: café sobre amarillo 10.9:1, café sobre lila 8.5:1, café sobre turquesa 8.4:1, blanco sobre `--color-ai` 5.7:1, naranja oscuro sobre `--color-primary-lightest` 4.5:1.

## Deuda conocida

Medida el 2026-10-06 sobre los archivos `.css` de `src/`:

- **Colores sueltos:** hay unos 460 colores escritos a mano frente a unos 1,430 usos de tokens. Los más repetidos no existen como token:

  | Color | Usos | Qué parece ser |
  |---|---|---|
  | `#e0e0e0` | 49 | Un gris de borde, distinto de `--color-border` |
  | `#c41e3a` | 36 | Un rojo que no pertenece a la paleta actual |
  | `#f8f8f8` | 28 | Un gris de fondo, distinto de `--color-bg-tertiary` |
  | `#dc2626` | 15 | Rojo de error; no hay token de error |

- **Faltan tokens** para estados: error, éxito y advertencia.
- **Faltan tokens** de tamaño de letra.

Unificar esto es una feature pendiente; no se corrige de paso al tocar una pantalla, salvo en lo que esa tarea cambie.

**Regla desde ahora:** código nuevo usa tokens. Si hace falta un color que no existe, se propone como token nuevo y se le pregunta a Carlos; no se escribe suelto.

## Historial de cambios

| Fecha | Cambio |
|---|---|
| 2026-10-06 | Documento creado a partir de `src/index.css`. Sin cambios de diseño. |
| 2026-10-09 | Se anota que la carta impresa tiene colores y letra propios, fuera de la paleta del sitio (FEAT-29). Sin cambios en el sitio. |
| 2026-12-21 | Rediseño FEAT-68, US R1: letra Plus Jakarta Sans, componentes base (botones en píldora, marcador, etiquetas), radios `--radius-xl` y `--radius-2xl`, sombras `--shadow-float` y `--shadow-hard`, contorno `--border-ink`. Colores sin cambios. |
