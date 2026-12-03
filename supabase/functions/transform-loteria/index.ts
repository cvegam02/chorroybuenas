import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';
import { buildCorsHeaders, parseAllowedOrigins } from '../_shared/cors.ts';
import {
  AI_DEADLINE_MS, createPrediction, firstOutput, runCharged, waitForPrediction, type ReplicateDeps,
} from '../_shared/replicate.ts';
import {
  applyResultToCard, type ApplyResultDeps, assertPredictionSucceeded, buildPredictionBody, mapSpendError, TRANSFORM_MODEL_PATH,
  parseTransformRequest, toErrorResponse,
} from '../_shared/transform.ts';

const TOKENS_PER_IMAGE = 1;
/** Donde se guardan las imágenes de las cartas; la carpeta de cada usuario es la que puede leer. */
const CARD_IMAGES_BUCKET = 'card-images';

const replicateDeps: ReplicateDeps = {
  fetchFn: fetch,
  sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  now: () => Date.now(),
};

Deno.serve(async (req) => {
  const deadlineAt = replicateDeps.now() + AI_DEADLINE_MS;
  const headers = buildCorsHeaders(req.headers.get('Origin'), parseAllowedOrigins(Deno.env.get('ALLOWED_ORIGINS')));
  const reply = (status: number, body: Record<string, unknown>) =>
    new Response(JSON.stringify(body), { status, headers });

  if (req.method === 'OPTIONS') return new Response('ok', { headers });
  if (req.method !== 'POST') return reply(405, { error: 'INVALID_REQUEST', message: 'Método no permitido.' });

  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY') ?? '';
  const serviceRoleKey = Deno.env.get('SERVICE_ROLE_KEY');
  const replicateToken = Deno.env.get('REPLICATE_API_TOKEN');
  if (!serviceRoleKey || !replicateToken) {
    console.error('transform-loteria: falta SERVICE_ROLE_KEY o REPLICATE_API_TOKEN');
    return reply(500, { error: 'CONFIG_ERROR', message: 'Servicio de IA no configurado.' });
  }

  const authHeader = req.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return reply(401, { error: 'NOT_LOGGED_IN', message: 'Se requiere autenticación.' });
  }
  const { data: { user }, error: userError } = await createClient(supabaseUrl, anonKey)
    .auth.getUser(authHeader.replace('Bearer ', '').trim());
  if (userError || !user) {
    return reply(401, { error: 'NOT_LOGGED_IN', message: 'Sesión inválida o expirada.' });
  }

  // Validar antes de cobrar: una petición inválida no debe costar un token.
  const parsed = parseTransformRequest(await req.json().catch(() => null));
  if (!parsed.ok) return reply(400, { error: 'INVALID_REQUEST', message: parsed.message });
  const request = parsed.value;

  const admin = createClient(supabaseUrl, serviceRoleKey);

  // La carta que se transforma tiene que ser del usuario (y de la lotería, si viene): se revisa antes de cobrar
  let card: { image_path: string | null; original_image_path: string | null } | null = null;
  if (request.cardId) {
    let query = admin.from('cards').select('image_path, original_image_path').eq('id', request.cardId).eq('user_id', user.id);
    if (request.setId) query = query.eq('set_id', request.setId);
    const { data, error } = await query.maybeSingle();
    if (error) {
      console.error('transform-loteria: cards', error.message);
      return reply(500, { error: 'AI_ERROR', message: 'No se pudo transformar la imagen.' });
    }
    if (!data) return reply(404, { error: 'CARD_NOT_FOUND', message: 'No encontramos esta carta.' });
    card = data;
  }
  const cardId = request.cardId;

  /** Guarda el resultado en la carpeta del usuario y lo aplica a la carta (FEAT-58, US A7). */
  const applyDeps: ApplyResultDeps = {
    download: async (url) => {
      const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      if (!res.ok) throw new Error(`descarga del resultado (${res.status})`);
      return await res.arrayBuffer();
    },
    upload: async (path, image) => {
      const { error } = await admin.storage.from(CARD_IMAGES_BUCKET)
        .upload(path, image, { contentType: 'image/webp', upsert: true });
      if (error) throw new Error(`subida del resultado: ${error.message}`);
    },
    applyToCard: async (path) => {
      const { data, error } = await admin.from('cards')
        .update({
          image_path: path,
          original_image_path: card?.original_image_path ?? card?.image_path ?? null,
          is_ai_generated: true,
        })
        .eq('id', cardId as string).eq('user_id', user.id)
        .select('id');
      if (error) throw new Error(`cards: ${error.message}`);
      return (data ?? []).length > 0;
    },
    remove: async (path) => {
      await admin.storage.from(CARD_IMAGES_BUCKET).remove([path]);
    },
  };

  try {
    const result = await runCharged({
      spend: async () => {
        const { data, error } = await admin.rpc('spend_tokens_for_user', {
          p_user_id: user.id,
          p_amount: TOKENS_PER_IMAGE,
          p_set_id: request.setId,
        });
        if (error) throw mapSpendError(error.message);
        return data as string;
      },
      refund: async (usageId) => {
        const { error } = await admin.rpc('refund_token_usage', { p_usage_id: usageId });
        if (error) throw new Error(`refund_token_usage: ${error.message}`);
      },
      onRefundError: (usageId, error) => {
        console.error('transform-loteria: no se pudo reembolsar el uso', usageId, error);
      },
      run: async () => {
        const created = await createPrediction(replicateDeps, replicateToken, buildPredictionBody(request), { path: TRANSFORM_MODEL_PATH, deadlineAt });
        const finished = await waitForPrediction(replicateDeps, replicateToken, created, {
          timeoutMs: AI_DEADLINE_MS, intervalMs: 3000, deadlineAt,
        });
        assertPredictionSucceeded(finished);
        const output = firstOutput(finished);
        // Dentro del cobro: si no se puede guardar en la carta, el token se devuelve
        const imagePath = cardId
          ? await applyResultToCard(applyDeps, { userId: user.id, cardId, outputUrl: output, now: Date.now() })
          : null;
        return { output, imagePath };
      },
    });
    return reply(200, { output: result.output, image_path: result.imagePath });
  } catch (err) {
    const response = toErrorResponse(err);
    if (response.internal) console.error('transform-loteria:', err);
    return reply(response.status, response.body);
  }
});
