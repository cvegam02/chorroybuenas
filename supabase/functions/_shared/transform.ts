import type { Prediction } from './replicate.ts';
import { fail, isUuid, validateImageDataUri, type ParseResult } from './validation.ts';

/** Modelo oficial de Replicate: se llama por su nombre, sin versión fija (gpt-image-1.5 ya no existe; Carlos eligió gpt-image-2.5-flare el 2026-12-04). */
export const TRANSFORM_MODEL_PATH = '/models/openai/gpt-image-2.5-flare/predictions';
const DEFAULT_PROMPT_STRENGTH = 0.5;

// Cola de las variantes 1 y 2 (reintentos por filtro de contenido): conserva el estilo original con «Don Clemente Gallo».
// La variante 0 ya no nombra la marca (FEAT-58 H12, 2026-12-04).
const LOTERIA_PROMPT_TAIL = `
Style: Traditional Don Clemente Gallo vintage lithograph from the 1940s. 
Visual details:
- Bold, thick black ink outlines. Naive folk art drawing style.
- Vibrant primary colors (Mexican pink, deep teal, sunflower yellow).
- Flat, solid colors with visible ink texture and aged paper grain.
- NO 3D, NO photorealism, NO modern digital gradients.
- NO text, NO borders inside the image.
The output should look like a hand-painted card from a vintage Loteria set.`;

const PROMPTS: Record<0 | 1 | 2, string> = {
  0: `Create an original hand-inked illustration as an authentic vintage Mexican Lotería card of the 1940s, based on the uploaded photograph. Redraw the entire scene from scratch as an ink drawing that was hand-colored and then printed: never a photo filter and never a smooth digital painting.

SUBJECTS (people, animals, objects)
- Drawn with confident black ink contours of medium weight and expressive, slightly irregular lines.
- Rich in detail, with fine ink hatching and cross-hatching that models hair, fur, fabric, leather, folds and faces. Details are visible but not heavy.
- Faces and animals keep a strong likeness: real face shape, features, expression, hairstyle, glasses, age. Natural skin tones with soft shading. Keep the exact real color of the eyes (dark eyes stay dark brown or black, never green, blue or light), and the real color of hair, eyebrows and skin: never recolor eyes, hair or skin for artistic effect. Accessories stay exactly where they are in the photo: glasses resting on the head stay on the head and are never moved onto the eyes. If the eyes are in shadow or hard to see, draw them dark brown.
- Keep their real colors, enriched and saturated: clothing, fur, objects and materials look vivid and warm.
- Keep every person, animal and object of the photo. Do not invent subjects and do not add body parts, people or animals that are not visible in the photo. If a hand or limb only holds or touches the main object, leave it out and show the object complete, with nothing coming out of it.

STYLIZATION (slightly less realistic)
- It must read clearly as an illustration, not as a realistic portrait. Stylize a little: simplified anatomy and proportions, slightly bolder and simpler shapes, and a touch of caricature in the most distinctive features.
- Faces keep a clear likeness but are drawn as illustrated characters: smoother skin, simplified wrinkles and no pores, slightly larger and more expressive eyes, simple clear shapes for lips, nose and brows, and less fine hatching on the face than on the rest.
- Hands, hair, clothing folds and objects are simplified into clear, confident shapes with fewer fine details.
- Only a little stylization: the people must still be easy to recognize.

BACKGROUND
- Repaint the background in bold, vivid lotería colors even if the photo's background is gray or plain: turquoise, mustard yellow, magenta pink, sky blue, leaf green and coral, as large simple areas or soft washes.
- The color has an uneven, hand-painted gouache texture: mottled, with soft irregular gradients and visible pigment grain.
- Recognizable background elements (furniture, floor, walls, objects) are kept but simplified, with little detail, so the subjects stand out. Simple cast shadows on the ground made of ink hatching.

ERA AND PRINTING STYLE
- It looks printed in a 1950s illustrated magazine, comic book or children's storybook: four-color offset printing with visible Ben-Day halftone dots in the shadows and color areas, and slight color misregistration, with the colors a little off from the black line art.
- Mid-century retro illustration look: bold poster-like colors, crisp dark inked linework like a comic book inker, and a limited ink palette of cyan, magenta, yellow and black mixed together.
- The paper stays clean and neutral: the retro look comes from the printing and the drawing, not from yellowing, sepia or aged paper.

PRINT TEXTURE
- Visible, rough printed ink grain over the whole image: speckles, stippling and slightly uneven ink coverage, like an old lithograph.
- Clean, neutral light colors in whites; no sepia, no yellow cast over the whole image.

FRAME
Surround the scene with a thin black rectangular frame line inside a clean cream card margin.

No added text, numbers, titles or watermarks. No smooth digital painting, no photographic look, no 3D, no anime, no flat vector art.`,
  1: `Create an original 2D folk art illustration inspired by the input image.
Do NOT preserve exact facial features, body proportions, or identity.
The result must be an original character.${LOTERIA_PROMPT_TAIL}`,
  2: `Create a symbolic illustration inspired by the theme and colors of the image.${LOTERIA_PROMPT_TAIL}`,
};

export interface TransformRequest {
  image: string;
  promptVariant: 0 | 1 | 2;
  strength: number;
  setId: string | null;
  /** La carta que se transforma: el servidor guarda el resultado y se lo aplica (FEAT-58, US A7). */
  cardId: string | null;
}

/**
 * Solo la imagen es obligatoria; los demás parámetros se normalizan a su valor por defecto.
 * El modelo no se elige desde el navegador: siempre se usa GPT-Image, que es el que aplica el filtro de contenido.
 */
export function parseTransformRequest(body: unknown): ParseResult<TransformRequest> {
  if (typeof body !== 'object' || body === null) return fail('Body JSON inválido.');
  const raw = body as Record<string, unknown>;

  const image = validateImageDataUri(raw.image);
  if (!image.ok) return image;

  const variant = raw.prompt_variant;
  const strength = raw.prompt_strength;
  return {
    ok: true,
    value: {
      image: image.value,
      promptVariant: variant === 1 || variant === 2 ? variant : 0,
      strength: typeof strength === 'number' && strength >= 0 && strength <= 1 ? strength : DEFAULT_PROMPT_STRENGTH,
      setId: isUuid(raw.set_id) ? raw.set_id : null,
      cardId: isUuid(raw.card_id) ? raw.card_id : null,
    },
  };
}

/** Cuerpo de la predicción de Replicate. */
export function buildPredictionBody(req: TransformRequest): { input: Record<string, unknown> } {
  return {
    input: {
      input_images: [req.image],
      prompt: PROMPTS[req.promptVariant],
      quality: 'low',
      aspect_ratio: '2:3',
      output_format: 'webp',
    },
  };
}

/** Lanza NSFW_FILTER / SENSITIVE_CONTENT_FILTER si el fallo fue un filtro de contenido. */
export function assertPredictionSucceeded(p: Prediction): void {
  if (p.status === 'succeeded') return;
  const msg = `${p.error ?? ''}${p.logs ?? ''}`.toLowerCase();
  if (/nsfw|blocked|safety|content policy/.test(msg)) throw new Error('NSFW_FILTER');
  if (/sensitive|e005/.test(msg)) throw new Error('SENSITIVE_CONTENT_FILTER');
  throw new Error(`Predicción ${p.status}: ${p.error ?? 'sin detalle'}`);
}

/** Traduce el error de la RPC spend_tokens_for_user a un código público, o conserva el detalle. */
export function mapSpendError(message: string): Error {
  if (message.includes('INSUFFICIENT_TOKENS')) return new Error('INSUFFICIENT_TOKENS');
  if (message.includes('RATE_LIMITED')) return new Error('RATE_LIMITED');
  return new Error(`spend_tokens_for_user: ${message}`);
}

const PUBLIC_ERRORS: Record<string, { status: number; message: string }> = {
  INSUFFICIENT_TOKENS: { status: 402, message: 'No tienes tokens suficientes.' },
  RATE_LIMITED: { status: 429, message: 'Demasiadas solicitudes. Espera un minuto e intenta de nuevo.' },
  NSFW_FILTER: { status: 422, message: 'La imagen fue bloqueada por el filtro de contenido.' },
  SENSITIVE_CONTENT_FILTER: { status: 422, message: 'La imagen fue marcada como contenido sensible.' },
  AI_TIMEOUT: { status: 504, message: 'La IA tardó demasiado. Intenta de nuevo.' },
  AI_BUSY: { status: 503, message: 'La IA está ocupada. Intenta de nuevo en un momento.' },
  CARD_NOT_FOUND: { status: 404, message: 'No encontramos esta carta.' },
};

export interface ApplyResultDeps {
  /** Baja la imagen que entregó Replicate (su enlace caduca). */
  download: (url: string) => Promise<ArrayBuffer>;
  /** La sube al espacio de imágenes de las cartas. */
  upload: (path: string, image: ArrayBuffer) => Promise<void>;
  /** La pone en la carta, guardando la foto de antes como original; false si la carta ya no existe. */
  applyToCard: (path: string) => Promise<boolean>;
  remove: (path: string) => Promise<void>;
}

/**
 * Guarda el resultado de la IA en la carpeta del usuario y lo aplica a la carta, para que no se pierda aunque se
 * cierre la página (FEAT-58, US A7; decisión del 2026-10-27). Devuelve la ruta. Si algo falla, lanza: quien lo
 * llama está dentro del cobro y devuelve el token.
 */
export async function applyResultToCard(
  deps: ApplyResultDeps,
  input: { userId: string; cardId: string; outputUrl: string; now: number },
): Promise<string> {
  const path = `${input.userId}/ai/${input.cardId}_${input.now}.webp`;
  const image = await deps.download(input.outputUrl);
  await deps.upload(path, image);
  if (!(await deps.applyToCard(path))) {
    await deps.remove(path).catch(() => {});
    throw new Error('CARD_NOT_FOUND');
  }
  return path;
}

/**
 * Respuesta HTTP para un error de la transformación. Los códigos conocidos se devuelven tal cual;
 * cualquier otro se reporta como AI_ERROR genérico (internal: true → el handler registra el detalle).
 */
export function toErrorResponse(err: unknown): {
  status: number;
  body: { error: string; message: string };
  internal: boolean;
} {
  const raw = err instanceof Error ? err.message : String(err);
  const known = PUBLIC_ERRORS[raw];
  if (known) return { status: known.status, body: { error: raw, message: known.message }, internal: false };
  return {
    status: 502,
    body: { error: 'AI_ERROR', message: 'No se pudo transformar la imagen. Intenta de nuevo.' },
    internal: true,
  };
}
