import type { Prediction } from './replicate.ts';
import { fail, isUuid, validateImageDataUri, type ParseResult } from './validation.ts';

/** Modelo oficial de Replicate: se llama por su nombre, sin versión fija (gpt-image-1.5 ya no existe). */
export const TRANSFORM_MODEL_PATH = '/models/openai/gpt-image-2/predictions';
const DEFAULT_PROMPT_STRENGTH = 0.5;

// Prompt original con «Don Clemente Gallo» (se había quitado en FEAT-58 H12; Carlos lo pidió de vuelta el 2026-12-04)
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
  0: `Transform this photo into a traditional Mexican lotería card illustration, inspired by the
classic Lotería Don Clemente cards (1940s printed edition, like the card "El Gallo"),
blended with a hand-drawn vintage engraving look.

Style blend:
- Hand-drawn folk-art illustration with simplified shapes and a charming, slightly naive
  feel, but with a detailed and recognizable face.
- Bold black ink contour lines around every shape.
- Colors mostly filled as flat solid areas, combined with moderate engraving-style
  cross-hatching for shading in folds, hair, shadows and depth. Not overly dense.
- Background redrawn with simplified shapes and flat color areas, with light hatching
  for texture, keeping its details recognizable but less busy than the photo.
- Old printing feel: subtle color misregistration where colors don't perfectly match
  the black lines, light halftone dots, ink texture and speckles, inside the illustration
  only.

Colors: soft pastel palette with a traditional lotería feel: light butter yellow, pale
pink, mint green, baby blue, soft peach, lavender and light warm browns. Light and gentle,
never dark or heavily saturated.

Fidelity (most important): redraw ONLY what is visible in the photo. Keep the exact same
framing, crop, pose, camera angle and composition. Do not extend the image, do not add
body parts, people, objects or background elements that are not in the photo, and do not
remove anything that is. If the photo is cut at the waist or chest, the illustration is
cut at the same place. Keep the person's face, features, hairstyle, expression and
clothing recognizable, with their real colors shifted to lighter pastel tones.
Any text, letters, logos or prints that appear in the photo (on t-shirts, clothing, signs
or objects) must be kept and copied exactly: same words, same spelling, same position and
same lettering style, redrawn in the illustration style.

Subject: the person is drawn directly over the background, outlined only with the black
contour line. No white outline, no halo, no glow, no sticker effect and no white gap
around the person.

Frame: clean, crisp, brand-new card border in solid flat white, with a sharp thin black
rectangular line around the scene. The frame must look freshly printed: no aging, no paper
texture, no stains, no yellowing, no worn edges.

Use the classic card only as a style reference: do not draw a rooster or any other
character from it. Do not add any new text that is not in the photo: no title, no card
name, no numbers, no watermark.`,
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
