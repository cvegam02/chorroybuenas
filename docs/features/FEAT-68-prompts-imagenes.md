# FEAT-68 — Prompts para las imágenes con personajes 3D sin rostro (US R7)

Decidido con Carlos el 2026-12-21: las imágenes del sitio dejan de mostrar personas reales. Cada una **se genera desde cero en Flow, a partir de una descripción**, tomando solo la idea de la imagen actual (por ejemplo: «un vaquero con sombrero negro, en una fiesta»). Se descartó convertir la foto original con edición: los resultados se veían raros.

**Estilo:** ilustración 3D estilizada (render tipo Blender, no foto) de personajes sin rostro: cabeza de huevo lisa color crema, sin ojos, nariz ni boca, pero con pelo, barba o bigote y complexiones distintas; ropa de todos los días y objetos detallados; el personaje nítido y el fondo difuminado. Referencia visual: `docs/features/FEAT-68-referencias/estilo-1.webp` a `estilo-4.webp`.

## Cómo hacerlo en Flow

1. **Apaga en la memoria el prompt de edición** («Estilo maniquí»): ya no se edita ninguna foto. Si quieres, deja solo la imagen `estilo-1.webp` como referencia de estilo. No hace falta: cada prompt ya describe el estilo completo.
2. **No subas la foto original.** Pega el prompt de la imagen y genera.
3. **Pon la proporción que indica cada prompt.** Las cartas van en vertical 2:3 (o 3:4 si no hay 2:3).
4. **Las cartas se generan sin marco, número ni nombre.** Yo les pongo el marco, el número y el título igual que los de ahora. Así el modelo no escribe texto, que es donde suele fallar.
5. **Una foto sirve para dos lugares:** la del vaquero, por ejemplo, es su carta y también su foto «antes» de la IA. Guarda cada resultado con el nombre que indica el prompt en una carpeta tuya y pásamela: yo las recorto, les pongo marco y las coloco en su lugar.
6. **Si sale como maniquí real o como foto**, regenera agregando: `3D illustration render, stylized character, not photorealistic, not a mannequin.`
7. **Cada personaje tiene su complexión y su pelo, barba o bigote**, y ropa de todos los días; solo lleva ropa tradicional cuando la carta lo pide (La Holandesita, La del Sombrero). Sin cara, pero con pelo.
8. **Si sale una cara**, regenera agregando: `Absolutely no facial features, the head is a perfectly smooth blank egg shape.`

## Bloque de estilo

Donde un prompt diga `[STYLE]`, pega este bloque completo:

```
Stylized 3D character illustration, a CGI render in the style of a modern Blender / Cinema 4D illustration (not a photo, not a real mannequin, not a store dummy). The characters are stylized faceless figures: a smooth egg-shaped head with no eyes, no nose, no mouth and no eyebrows, with smooth cream matte skin like soft clay. Each character has its own body type (slim, tall, short, chubby, broad, elderly) and its own hairstyle or facial hair (hair, beard, mustache, bald) as described, in stylized 3D. They wear everyday modern clothes and accessories (not traditional costumes unless the description asks for it) and have expressive body language. The scene is also a stylized 3D render, with soft global illumination, warm cozy light, a clean composition and a softly blurred background so the character and the action stand out. Warm palette with touches of orange, teal and mustard yellow. No text, no letters, no logos, no watermark.
```

---

## 1. Fotos de las cartas (vertical 2:3)

Cada una sale como carta en el inicio y, las marcadas, también como foto «antes» en Beneficios.

**`vaquero.jpg`: El Vaquero** (carta 14 del inicio y «antes» del vaquero)
```
Waist-up view of a broad-shouldered faceless man character with a full dark beard, wearing a black cowboy hat, a black button-up shirt with the top buttons open and a thin silver chain, taking a selfie at a family party at night; warm string lights and blurred guests behind him. Vertical 2:3. [STYLE]
```

**`holandesita.jpg`: La Holandesita** (carta 1 del inicio)
```
Full-body view of a small faceless toddler girl character with two short pigtails, wearing a white sun hat with a red flower, a white blouse, a colorful striped folkloric skirt and little shoes, standing proudly on a patterned tile floor at the door of a house, holding an adult character's hand that enters from the edge of the frame. Vertical 2:3. [STYLE]
```

**`abuelos.jpg`: Los Abuelos** (carta 3 del inicio)
```
Two older faceless characters hugging behind a table with a birthday cake and candles: a bald grandfather with a thick white mustache and a round belly, in a dark t-shirt, and a short grandmother with a gray bun, in a black blouse; a colorful birthday banner blurred behind them. Vertical 2:3. [STYLE]
```

**`payasita.jpg`: La Payasita** (carta 12 del inicio y «antes» de la payasita)
```
Close view of a small faceless girl character with long dark curly hair decorated with colorful sprinkles, a round red clown nose on her blank face, wearing a red and purple clown costume, balloons blurred behind her at a children's party. Vertical 2:3. [STYLE]
```

**`hermanitos.jpg`: Los Hermanitos** (carta 11 del inicio)
```
Two small faceless sibling characters sitting together in a shopping cart seat, one leaning on the other: a chubby toddler boy with a little tuft of light brown hair in a mint-green shirt, and an older girl with a long straight ponytail in a pink t-shirt; a blurred store aisle behind them. Vertical 2:3. [STYLE]
```

**`sombrero.jpg`: La del Sombrero** (carta 13 del inicio)
```
A plump faceless woman character with short wavy black hair, wearing a big red and white Mexican sombrero and a navy blouse with colorful embroidered flowers, sitting at a table with a striped tablecloth and a small potted cactus, a blurred outdoor restaurant behind her. Vertical 2:3. [STYLE]
```

**`consentida.jpg`: La Consentida** (carta 15 del inicio y «antes» de la consentida)
```
A slim faceless girl character around eight years old with long straight brown hair, wearing a dark sweater, hugging a crocheted teddy bear while sitting at a wooden table, a blurred shopping mall with a balloon in the background. Vertical 2:3. [STYLE]
```

**`jefita.jpg`: La Jefita** (para la galería ilustrada)
```
An older faceless woman character with short silver hair, a little chubby, wearing sunglasses and a navy tracksuit, relaxing in a white garden chair with her arms behind her head, a blurred garden with flowers and a brick wall behind her. Vertical 2:3. [STYLE]
```

## 1b. Cartas extra para completar 24 (vertical 2:3)

Con las 8 de arriba, La Chata y El Michi, estas 14 completan la baraja mínima de 24: así los tableros de 4×4 del paso 2 y de los videos salen distintos entre sí. Los nombres se pueden cambiar sin tocar el prompt.

**`cumpleanera.jpg`: La Cumpleañera**
```
A faceless girl character around ten years old with curly red hair, in a party dress and a paper party hat, leaning over a birthday cake to blow out the candles, confetti and balloons blurred behind her. Vertical 2:3. [STYLE]
```

**`compadre.jpg`: El Compadre**
```
A tall, heavyset faceless man character with a thick black mustache and a cap, wearing a polo shirt and an apron, proudly holding grill tongs next to a backyard grill with smoke rising, blurred string lights and guests behind him. Vertical 2:3. [STYLE]
```

**`tia.jpg`: La Tía**
```
A curvy faceless woman character with big curly hair and big gold hoop earrings, in a colorful cardigan, carrying a steaming tray of food with both hands, a blurred warm kitchen behind her. Vertical 2:3. [STYLE]
```

**`bebe.jpg`: La Bebé**
```
A chubby faceless baby character with a single curl of hair and a little bow, wearing a bib, sitting in a high chair holding a spoon up in the air, a blurred dining room behind her. Vertical 2:3. [STYLE]
```

**`cantador.jpg`: El Cantador**
```
A middle-aged faceless man character, bald with a gray goatee, in a checkered shirt, standing at the head of a table holding up a deck of lotería cards and showing one card with enthusiastic body language, a blurred family party behind him. Vertical 2:3. [STYLE]
```

**`comadres.jpg`: Las Comadres**
```
Two faceless women characters sitting side by side on a sofa with coffee mugs, leaning toward each other as if sharing gossip: one slim with a blonde bob and a patterned blouse, one plump with a long black braid and a cardigan; a blurred cozy living room behind them. Vertical 2:3. [STYLE]
```

**`primo.jpg`: El Primo**
```
A lanky faceless teenage boy character with messy dyed-blue hair, in a hoodie and big headphones, sitting on the floor holding a video game controller, the glow of a blurred TV in front of him. Vertical 2:3. [STYLE]
```

**`novia.jpg`: La Novia**
```
A faceless bride character with an elegant dark updo, in a white dress and long veil, holding a bouquet of colorful flowers, a blurred garden wedding with string lights behind her. Vertical 2:3. [STYLE]
```

**`graduado.jpg`: El Graduado**
```
A tall, slim faceless young man character with a short beard and curly hair under a graduation cap, in a graduation gown, raising a rolled diploma tied with a ribbon, a blurred ceremony and confetti behind him. Vertical 2:3. [STYLE]
```

**`cocinera.jpg`: La Cocinera**
```
A short, round older faceless woman character with a long gray braid, in a simple apron, stirring a big pot with a wooden spoon, steam rising, a blurred home kitchen behind her. Vertical 2:3. [STYLE]
```

**`futbolista.jpg`: El Futbolista**
```
A skinny faceless boy character with a buzz cut, in a soccer jersey and shorts, one foot on a soccer ball and arms raised in celebration, a blurred backyard with a small goal behind him. Vertical 2:3. [STYLE]
```

**`musico.jpg`: El Músico**
```
A faceless man character with long hair in a ponytail and a full beard, in a denim jacket, playing an acoustic guitar on a stool, a blurred living-room party with warm lights behind him. Vertical 2:3. [STYLE]
```

**`dormilon.jpg`: El Dormilón**
```
A chubby faceless man character with a scruffy beard, asleep on a sofa with a teal neck pillow and a coffee cup about to tip over on the armrest, a blurred living room behind him. Vertical 2:3. [STYLE]
```

**`maestra.jpg`: La Maestra**
```
A slim faceless woman character with a neat gray bun and round glasses on her smooth head, in a mustard cardigan, holding a book and pointing at a blurred chalkboard with colorful drawings behind her. Vertical 2:3. [STYLE]
```

> **La Chata (perro) y El Michi (gato)** se quedan como están: no son personas.

## 2. Galería ilustrada «con IA» (vertical 2:3)

**La mejor opción:** sube las fotos nuevas a tu propia app y usa «Transformar con IA». Así la galería muestra exactamente lo que hace el producto. Haz `vaquero`, `consentida`, `abuelos`, `payasita` y `jefita`.

**Respaldo en Flow:** usa el mismo prompt de la foto y cambia el bloque `[STYLE]` por este:

```
Traditional Mexican lotería card illustration: bold black outlines, flat vintage colors, slightly textured paper, simple soft background with flat shapes so the figure stands out. The figure is the same stylized faceless character, with the same hair, beard and body type, and no facial features. No text, no letters, no numbers.
```

## 3. Escenas

**`mesa-loteria.jpg`: la mesa** (horizontal 4:3; se usa en el inicio y en ¿Cómo se juega?)

Rehecha el 2026-12-21: la primera salió como foto real, con una mano de persona y tableros de dibujo plano que no son los del sitio. Ahora Flow solo hace la mesa con **tres hojas en blanco**; yo pongo encima los tableros reales que arma el sitio (4×4, «TABLERO 1», cartas de la baraja 3D). Por eso las hojas tienen que salir lisas, enteras, sin nada encima y sin dibujos. Genera 3 o 4 y quédate con la que tenga las hojas más planas y completas.
```
Top-down view, straight from above, of a wooden table during a family lotería game night. On the table lie three blank cream-colored rectangular paper sheets in portrait orientation, each fully visible, completely flat, plain and empty with nothing printed or drawn on them, not overlapping each other and not covered by any object, each one slightly rotated at a different small angle. Around the sheets: a striped Mexican tablecloth runner in orange, teal and mustard, small piles of dried pinto beans, a clay cup of beans, a glass of horchata, a small clay jarrito and a few loose beans. From the bottom right edge, a smooth cream faceless 3D character hand reaches for the pile of beans, away from the sheets. Soft warm evening light from the top left with soft shadows; the whole table in focus. Horizontal 4:3. [STYLE]
```

**`paso-1-fotos.png`: subir las fotos** (horizontal 4:3)
```
A small stack of three instant-print photos on a dark surface, slightly fanned out; the top photo, in sharp focus, shows a small faceless girl character in a navy sailor outfit with a white collar; the photos behind it show a faceless character at the beach and a carved pumpkin, softly blurred. Horizontal 4:3. [STYLE]
```

**`familia.png`: la familia jugando** (horizontal 16:9)
```
A family of faceless characters of different ages around a wooden table in a warm Mexican dining room, playing lotería and celebrating: a bald grandfather with a white mustache holds up a card, the others raise their arms; a plump grandmother with a gray bun, a tall father with a beard, a mother with a long ponytail and two children with messy hair, each with its own body type and everyday clothes. Printed lotería boards and dried beans on the table in focus; the room, string lights and decorations behind them in a soft warm blur. Horizontal 16:9. [STYLE]
```

## 4. Fondos de las ocasiones (horizontal 16:9)

Pedido por Carlos el 2026-12-21: cada mosaico de «Para cada ocasión» en el inicio lleva de fondo una escena de su evento. El texto blanco va encima, abajo a la izquierda, así que **el personaje y la acción van a la derecha** y la zona izquierda queda más tranquila. Yo les pongo una sombra café encima para que el texto se lea. En cada escena se está jugando lotería, para que se entienda para qué sirve. Guárdalas con el nombre que indica cada una.

**`ocasion-baby-shower.jpg`**
```
A baby shower in a bright living room decorated with pastel balloons, a "baby" garland without letters and a small gift table. On the right side, a pregnant faceless woman character with long wavy hair and a loose mint dress laughs holding up a lotería card, next to a faceless friend with a short bob haircut; printed lotería boards with dried beans, cupcakes and a baby bottle on a low table in front of them. The left side of the image is a soft, calm, blurred background with pastel tones. Horizontal 16:9. [STYLE]
```

**`ocasion-familia.jpg`**
```
A Christmas posada at a Mexican family home at night: papel picado, a colorful piñata and warm string lights. On the right side, a bald grandfather with a white mustache sings out a lotería card while a plump grandmother with a gray bun and a little boy with messy hair place dried beans on their printed boards; mugs of ponche and tamales on the wooden table. The left side of the image is a soft, calm, warm blurred background. Absolutely no facial features, the head is a perfectly smooth blank egg shape. Horizontal 16:9. [STYLE]
```

**`ocasion-oficina.jpg`**
```
An office break room during a team celebration: laptops closed, a coffee machine, a whiteboard and a few balloons. On the right side, three faceless coworker characters around a meeting table play lotería: a tall man with glasses, a rolled-up shirt and a lanyard holds up a card; a woman with a high ponytail and a blazer cheers; a chubby man with a beard and a hoodie places a bean; coffee cups and a box of donuts next to the printed boards. The left side of the image is a soft, calm, blurred office background. Horizontal 16:9. [STYLE]
```

**`ocasion-amigos.jpg`**
```
A cozy evening with friends on a rooftop terrace with string lights, plants and city lights far behind. On the right side, four faceless friend characters of different body types sit on cushions around a low table playing lotería: one with curly hair raises both arms celebrating, another with a beanie and a beard laughs, another with a short pixie cut points at a board; snacks, chips with salsa and drinks with lime next to the printed boards and dried beans. The left side of the image is a soft, calm, blurred night background. Horizontal 16:9. [STYLE]
```

**`ocasion-ninos.jpg`**
```
A children's afternoon at home on a colorful rug with toys around. On the right side, three small faceless kid characters play lotería with big printed boards: a girl with two pigtails proudly shows a full board, a boy with a cap places a big dried bean, a smaller boy with messy hair claps; crayons, juice boxes and a stuffed toy beside them. The left side of the image is a soft, calm, blurred playroom background with bright cheerful colors. Horizontal 16:9. [STYLE]
```

**`ocasion-fiesta.jpg`**
```
A wedding reception in a garden at dusk: round tables with white tablecloths, flower centerpieces, hanging paper lanterns and string lights. On the right side, a faceless bride character with an updo and a white dress and a faceless groom with a beard and a navy suit laugh while playing lotería with their guests; printed lotería boards, dried beans and champagne glasses on the table. The left side of the image is a soft, calm, warm blurred garden background. Horizontal 16:9. [STYLE]
```

## Baraja de ejemplo (nombres aprobados por Carlos el 2026-12-21)

Generadas por Carlos en Flow. Las fotos sin marco están en `public/media/baraja/fotos/<archivo>.jpg` (600×900) y las cartas con marco, número y título en `public/media/baraja/cartas/NN-<archivo>.jpg` (450×675, mismo marco crema y letra Arvo que las cartas actuales). Las armó el script `baraja.py` de la sesión.

| # | Título | Archivo |
|---|---|---|
| 1 | La Holandesita | `holandesita` |
| 2 | El Vaquero | `vaquero` |
| 3 | Los Abuelos | `abuelos` |
| 4 | La Payasita | `payasita` |
| 5 | La Chata | `chata` |
| 6 | Los Hermanitos | `hermanitos` |
| 7 | La Adelita | `adelita` |
| 8 | La Consentida | `consentida` |
| 9 | La Jefita | `jefita` |
| 10 | La Cumpleañera | `cumpleanera` |
| 11 | El Parrillero | `parrillero` |
| 12 | La Tía | `tia` |
| 13 | La Bebé | `bebe` |
| 14 | El Tío | `tio` |
| 15 | Las Comadres | `comadres` |
| 16 | El Gamer | `gamer` |
| 17 | La Novia | `novia` |
| 18 | El Graduado | `graduado` |
| 19 | La Cocinera | `cocinera` |
| 20 | El Futbolista | `futbolista` |
| 21 | El Músico | `musico` |
| 22 | El Dormilón | `dormilon` |
| 23 | La Maestra | `maestra` |
| 24 | El Michi | `michi` |

**Mascotas en 3D (decidido el 2026-12-21).** La Chata y El Michi se generan en el mismo estilo 3D. Los animales sí llevan ojos y hocico: sin cara se verían raros y dejarían de reconocerse. Donde el prompt diga `[PET STYLE]`, pega este bloque:

```
Stylized 3D illustration, a CGI render in the style of a modern Blender / Cinema 4D illustration (not a photo), soft clay-like matte materials, cute stylized proportions, soft global illumination, warm cozy light, the animal in sharp focus and a soft creamy blurred background, warm palette with touches of orange, teal and mustard yellow. No text, no letters, no logos, no watermark.
```

**`chata.jpg`: La Chata** (carta 5)
```
A chubby fawn pug with a black wrinkled face, big round dark eyes and a little pink tongue out, lying on a soft cream blanket with its front paws forward, looking at the camera, a blurred cozy living room behind it. Vertical 2:3. [PET STYLE]
```

**`michi.jpg`: El Michi** (carta 24)
```
A gray tabby cat with striped fur, big green eyes and long whiskers, sitting upright on a sunny windowsill next to a small potted plant, tail wrapped around its paws, looking at the camera, a blurred street with warm light behind it. Vertical 2:3. [PET STYLE]
```

Escenas: la familia, las fotos instantáneas y la mesa siguen en `~/Imágenes/loteria nuevas` y se acomodan al construir R2.

## Lo que no hace falta generar

- **`paso-2-tablero.jpg`, `paso-3-baraja.jpg` y los videos del héroe** (`hero-cartas.mp4`, `hero-gratis.mp4` y sus `-poster.jpg`) se arman con las cartas nuevas. Los rehago yo.
- **Se quedan como están:** `antes-la-chata.jpg`, `ia-la-chata.jpg`, las cartas de La Chata y El Michi, las cartas tradicionales (`que-es-la-loteria/`), las de Halloween, `og-image.jpg` y `comosejuega.png`.
