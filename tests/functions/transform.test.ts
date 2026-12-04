import { describe, expect, it } from 'vitest';
import {
  applyResultToCard, assertPredictionSucceeded, buildPredictionBody, mapSpendError, parseTransformRequest, toErrorResponse, TRANSFORM_MODEL_PATH,
  type ApplyResultDeps,
} from '../../supabase/functions/_shared/transform.ts';
import { isUuid, validateImageDataUri } from '../../supabase/functions/_shared/validation.ts';

const IMG = 'data:image/jpeg;base64,AAAA';
const SET = '3f2b8c1e-5a4d-4e6f-9b7a-1c2d3e4f5a6b';

describe('validateImageDataUri', () => {
  it('acepta jpeg, png y webp en base64', () => {
    for (const mime of ['jpeg', 'png', 'webp']) {
      expect(validateImageDataUri(`data:image/${mime};base64,AAAA`).ok).toBe(true);
    }
  });

  it.each([
    ['no string', 42],
    ['ausente', undefined],
    ['url http', 'https://evil.test/a.jpg'],
    ['svg', 'data:image/svg+xml;base64,AAAA'],
    ['sin base64', 'data:image/png,AAAA'],
    ['payload vacío', 'data:image/png;base64,'],
    ['caracteres inválidos', 'data:image/png;base64,<script>'],
  ])('rechaza: %s', (_name, image) => {
    expect(validateImageDataUri(image).ok).toBe(false);
  });

  it('rechaza imágenes sobre el tope', () => {
    expect(validateImageDataUri('data:image/png;base64,' + 'A'.repeat(50), 40)).toEqual({ ok: false, message: 'La imagen es demasiado grande.' });
  });
});

describe('isUuid', () => {
  it('distingue uuids', () => {
    expect(isUuid(SET)).toBe(true);
    expect(isUuid('nope')).toBe(false);
    expect(isUuid(undefined)).toBe(false);
  });
});

describe('parseTransformRequest', () => {
  it('aplica los valores por defecto', () => {
    expect(parseTransformRequest({ image: IMG })).toEqual({
      ok: true, value: { image: IMG, promptVariant: 0, strength: 0.5, setId: null, cardId: null },
    });
  });

  it('respeta parámetros válidos', () => {
    expect(parseTransformRequest({ image: IMG, prompt_variant: 2, prompt_strength: 0.3, set_id: SET })).toEqual({
      ok: true, value: { image: IMG, promptVariant: 2, strength: 0.3, setId: SET, cardId: null },
    });
  });

  it('normaliza parámetros fuera de rango en vez de fallar', () => {
    const r = parseTransformRequest({ image: IMG, model: 'otro', prompt_variant: 9, prompt_strength: 5, set_id: 'x' });
    expect(r).toEqual({ ok: true, value: { image: IMG, promptVariant: 0, strength: 0.5, setId: null, cardId: null } });
  });

  it('ignora el modelo que pida el navegador: siempre se usa el modelo principal', () => {
    const asked = parseTransformRequest({ image: IMG, model: 'flux' });
    const plain = parseTransformRequest({ image: IMG });
    expect(asked).toEqual(plain);
    if (!asked.ok || !plain.ok) throw new Error('la petición debía ser válida');
    const body = buildPredictionBody(asked.value);
    expect(body).toEqual(buildPredictionBody(plain.value));
    expect(body.input).toMatchObject({ input_images: [IMG] });
  });

  it.each([
    ['cuerpo nulo', null],
    ['cuerpo que no es objeto', 'hola'],
    ['sin imagen', {}],
    ['imagen como url', { image: 'https://example.com/a.jpg' }],
  ])('rechaza: %s', (_name, body) => {
    expect(parseTransformRequest(body).ok).toBe(false);
  });
});

describe('buildPredictionBody', () => {
  const base = { image: IMG, promptVariant: 0 as const, strength: 0.5, setId: null };

  it('gpt-image-2.5-flare: se llama por nombre (sin versión fija) y sin input_fidelity, que ya no existe', () => {
    expect(TRANSFORM_MODEL_PATH).toBe('/models/openai/gpt-image-2.5-flare/predictions');
    const body = buildPredictionBody(base);
    expect(body).not.toHaveProperty('version');
    expect(body.input).not.toHaveProperty('input_fidelity');
  });

  it('gpt-image-2.5-flare: misma imagen, 2:3, calidad low y prompt según variante', () => {
    const high = buildPredictionBody(base).input as Record<string, unknown>;
    expect(high).toMatchObject({ input_images: [IMG], aspect_ratio: '2:3', quality: 'low', output_format: 'webp' });
    const low = buildPredictionBody({ ...base, strength: 0.3, promptVariant: 2 }).input as Record<string, unknown>;
    expect(low.prompt).toContain('symbolic illustration');
    expect(low.prompt).not.toBe(high.prompt);
  });
});

describe('assertPredictionSucceeded', () => {
  it('no lanza si la predicción terminó bien', () => {
    expect(() => assertPredictionSucceeded({ id: 'p', status: 'succeeded' })).not.toThrow();
  });

  it.each([
    ['NSFW detected', 'NSFW_FILTER'],
    ['request blocked by safety system', 'NSFW_FILTER'],
    ['violates content policy', 'NSFW_FILTER'],
    ['flagged as sensitive (E005)', 'SENSITIVE_CONTENT_FILTER'],
  ])('clasifica "%s" como %s', (error, code) => {
    expect(() => assertPredictionSucceeded({ id: 'p', status: 'failed', error })).toThrow(code);
  });

  it('detecta el filtro también en los logs', () => {
    expect(() => assertPredictionSucceeded({ id: 'p', status: 'failed', error: null, logs: 'code e005' })).toThrow('SENSITIVE_CONTENT_FILTER');
  });

  it('otros fallos y cancelaciones lanzan un error genérico', () => {
    expect(() => assertPredictionSucceeded({ id: 'p', status: 'failed', error: 'CUDA out of memory' })).toThrow('Predicción failed');
    expect(() => assertPredictionSucceeded({ id: 'p', status: 'canceled' })).toThrow('Predicción canceled');
  });
});

describe('mapSpendError', () => {
  it('reconoce los códigos de la RPC dentro del mensaje de Postgres', () => {
    expect(mapSpendError('INSUFFICIENT_TOKENS').message).toBe('INSUFFICIENT_TOKENS');
    expect(mapSpendError('ERROR: RATE_LIMITED').message).toBe('RATE_LIMITED');
  });
  it('otros errores conservan el detalle para el log', () => {
    expect(mapSpendError('connection refused').message).toBe('spend_tokens_for_user: connection refused');
  });
});

describe('toErrorResponse', () => {
  it.each([
    ['INSUFFICIENT_TOKENS', 402],
    ['RATE_LIMITED', 429],
    ['NSFW_FILTER', 422],
    ['SENSITIVE_CONTENT_FILTER', 422],
    ['AI_TIMEOUT', 504],
    ['AI_BUSY', 503],
  ])('%s responde %i con su propio código', (code, status) => {
    const r = toErrorResponse(new Error(code));
    expect(r).toMatchObject({ status, body: { error: code }, internal: false });
    expect(r.body.message.length).toBeGreaterThan(0);
  });

  it('cualquier otro error responde AI_ERROR genérico sin filtrar el detalle', () => {
    const r = toErrorResponse(new Error('Replicate API (422): secret internal detail'));
    expect(r).toMatchObject({ status: 502, body: { error: 'AI_ERROR' }, internal: true });
    expect(r.body.message).not.toContain('secret');
  });

  it('acepta valores que no son Error', () => {
    expect(toErrorResponse('RATE_LIMITED').status).toBe(429);
    expect(toErrorResponse(undefined).status).toBe(502);
  });
});

describe('parseTransformRequest con la carta (FEAT-58, US A7)', () => {
  it('lee el id de la carta que se transforma', () => {
    const r = parseTransformRequest({ image: IMG, set_id: SET, card_id: SET });
    expect(r.ok && r.value.cardId).toBe(SET);
  });

  it('un id que no es uuid se ignora', () => {
    const r = parseTransformRequest({ image: IMG, card_id: 'x' });
    expect(r.ok && r.value.cardId).toBeNull();
  });
});

describe('applyResultToCard (FEAT-58, US A7)', () => {
  const deps = (over: Partial<ApplyResultDeps> = {}) => {
    const calls: string[] = [];
    const d: ApplyResultDeps = {
      download: async () => { calls.push('download'); return new Uint8Array([1, 2]).buffer; },
      upload: async (path) => { calls.push(`upload ${path}`); },
      applyToCard: async () => { calls.push('apply'); return true; },
      remove: async (path) => { calls.push(`remove ${path}`); },
      ...over,
    };
    return { d, calls };
  };
  const input = { userId: 'u1', cardId: 'c1', outputUrl: 'https://replicate/x.webp', now: 1700 };

  it('guarda la imagen en la carpeta del usuario y la aplica a la carta', async () => {
    const { d, calls } = deps();
    await expect(applyResultToCard(d, input)).resolves.toBe('u1/ai/c1_1700.webp');
    expect(calls).toEqual(['download', 'upload u1/ai/c1_1700.webp', 'apply']);
  });

  it('si no se pudo bajar o subir, lanza (y el token se devuelve)', async () => {
    const { d } = deps({ upload: async () => { throw new Error('storage'); } });
    await expect(applyResultToCard(d, input)).rejects.toThrow('storage');
  });

  it('si la carta ya no existe, borra el archivo y lanza CARD_NOT_FOUND', async () => {
    const { d, calls } = deps({ applyToCard: async () => false });
    await expect(applyResultToCard(d, input)).rejects.toThrow('CARD_NOT_FOUND');
    expect(calls).toContain('remove u1/ai/c1_1700.webp');
  });
});

describe('prompts (Don Clemente, pedido por Carlos el 2026-12-04)', () => {
  const promptOf = (variant: 0 | 1 | 2) =>
    String(buildPredictionBody({ image: IMG, promptVariant: variant, strength: 0.3, setId: null, cardId: null }).input.prompt);

  it('la variante 0 pide una carta de lotería dibujada a tinta, impresa como revista de los 50, con fondo repintado y marco', () => {
    const body = buildPredictionBody({ image: IMG, promptVariant: 0, strength: 0.3, setId: null, cardId: null });
    expect(body.input.input_images).toEqual([IMG]);
    const p = promptOf(0);
    expect(p).toContain('authentic vintage Mexican Lotería card of the 1940s');
    expect(p).toContain('1950s illustrated magazine, comic book or children');
    expect(p).toContain('STYLIZATION (slightly less realistic)');
    expect(p).toContain('Repaint the background in bold, vivid lotería colors');
    expect(p).toContain('thin black rectangular frame line inside a clean cream card margin');
    expect(p).toContain('do not add body parts, people or animals that are not visible in the photo');
    expect(p).toContain('no sepia');
    expect(p).toContain('never green, blue or light');
    expect(p).toContain('glasses resting on the head stay on the head');
  });

  it('la variante 0 ya no nombra la marca «Don Clemente»', () => {
    expect(promptOf(0)).not.toMatch(/clemente|gallo/i);
  });

  it('las variantes 1 y 2 conservan el estilo original de Don Clemente Gallo', () => {
    for (const variant of [1, 2] as const) {
      expect(promptOf(variant)).toContain('Style: Traditional Don Clemente Gallo vintage lithograph from the 1940s.');
    }
  });
});
