/* Servidor de alertas de Mejor Sin Pastillas (Cloudflare Worker).
   - Guarda la suscripción push de cada teléfono y sus preferencias (sin datos de salud).
   - Cada 5 minutos revisa a quién le toca un aviso y lo manda como notificación push.
   Reglas: recordatorio diario solo si ese día no completó La salud de mi día; logros y resumen,
   como máximo un aviso de esos por día; nunca dos veces el mismo aviso. */
import { buildPushPayload } from "@block65/webcrypto-web-push";

const ORIGENES = ["https://app.mejorsinpastillas.com", "https://maurotortolo.github.io"];
const TZ_DEF = "America/Argentina/Buenos_Aires";
const HITOS = [3, 7, 14, 21, 30];

function hito(n) { let h = 0; for (const x of HITOS) if (n >= x) h = x; if (n >= 60) h = Math.floor(n / 30) * 30; return h; }

function cors(req) {
  const o = req.headers.get("Origin") || "";
  const ok = ORIGENES.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
  return { "Access-Control-Allow-Origin": ok ? o : ORIGENES[0], "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
}
function json(req, data, status = 200) { return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", ...cors(req) } }); }

/* Fecha y hora local de la persona */
function local(tz, ahora = new Date()) {
  let f;
  try { f = new Intl.DateTimeFormat("en-CA", { timeZone: tz || TZ_DEF, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" }); }
  catch (e) { f = new Intl.DateTimeFormat("en-CA", { timeZone: TZ_DEF, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" }); }
  const p = Object.fromEntries(f.formatToParts(ahora).map(x => [x.type, x.value]));
  const fecha = `${p.year}-${p.month}-${p.day}`;
  const dow = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(p.weekday); // 0 = lunes
  return { fecha, hhmm: `${p.hour}:${p.minute}`, dow };
}
function addDays(s, n) { const d = new Date(s + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function lunes(fecha, dow) { return addDays(fecha, -dow); }

const MENSAJES = {
  diario: () => ({ title: "¿Cómo estuvo tu día?", body: "Tomate un par de minutos para completar La salud de mi día.", url: "planilla/", tag: "msp-diario" }),
  logro: (h) => ({ title: "¡Felicitaciones! 🎉", body: h === 3 ? "Completaste La salud de mi día 3 días seguidos. Así empieza un hábito: un día a la vez." : `Ya llevás ${h} días seguidos completando La salud de mi día. La constancia es lo que hace que un hábito se quede.`, url: "./", tag: "msp-logro" }),
  resumen: () => ({ title: "Tu semana está lista", body: "Mirá cómo te fue en La salud de mi día comparado con la semana anterior.", url: "./", tag: "msp-resumen" }),
  prueba: () => ({ title: "¡Listo! Las alertas funcionan", body: "Así te van a llegar los avisos de Mejor Sin Pastillas.", url: "alertas/", tag: "msp-prueba" })
};

/* Claves VAPID: se generan solas la primera vez y quedan guardadas en la base de datos. */
let VAPID = null;
function b64u(buf) { return btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function deB64u(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); }
async function vapid(env) {
  if (VAPID) return VAPID;
  let fila = await env.DB.prepare("SELECT v FROM config WHERE k = 'vapid'").first();
  if (!fila) {
    const par = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign"]);
    const jwk = await crypto.subtle.exportKey("jwk", par.privateKey);
    const pub = b64u(new Uint8Array([4, ...deB64u(jwk.x), ...deB64u(jwk.y)]));
    await env.DB.prepare("INSERT OR IGNORE INTO config (k, v) VALUES ('vapid', ?)").bind(JSON.stringify({ publicKey: pub, privateKey: jwk.d })).run();
    fila = await env.DB.prepare("SELECT v FROM config WHERE k = 'vapid'").first();
  }
  VAPID = { subject: env.VAPID_SUBJECT || "https://app.mejorsinpastillas.com", ...JSON.parse(fila.v) };
  return VAPID;
}

async function enviar(env, fila, msg) {
  const sub = { endpoint: fila.endpoint, expirationTime: null, keys: { p256dh: fila.p256dh, auth: fila.auth } };
  const vapidKeys = await vapid(env);
  const payload = await buildPushPayload({ data: msg, options: { ttl: 6 * 3600, urgency: "normal", topic: msg.tag } }, sub, vapidKeys);
  const r = await fetch(fila.endpoint, payload);
  if (r.status === 404 || r.status === 410) { await env.DB.prepare("DELETE FROM subs WHERE endpoint = ?").bind(fila.endpoint).run(); return "baja"; }
  if (!r.ok) { console.log("push error", r.status, await r.text().catch(() => "")); return "error"; }
  return "ok";
}

function validoSub(s) { return s && typeof s.endpoint === "string" && /^https:\/\//.test(s.endpoint) && s.endpoint.length < 1000 && s.keys && typeof s.keys.p256dh === "string" && typeof s.keys.auth === "string"; }
function hora(h) { return typeof h === "string" && /^\d{2}:\d{2}$/.test(h) ? h : "21:00"; }
function fechaOk(f) { return typeof f === "string" && /^\d{4}-\d{2}-\d{2}$/.test(f) ? f : null; }

async function api(req, env) {
  const url = new URL(req.url);
  if (req.method === "OPTIONS") return new Response(null, { headers: cors(req) });
  if (req.method === "GET" && url.pathname === "/") return json(req, { ok: true, servicio: "Alertas de Mejor Sin Pastillas" });
  if (req.method === "GET" && url.pathname === "/clave") return json(req, { publicKey: (await vapid(env)).publicKey });
  if (req.method !== "POST") return json(req, { error: "no encontrado" }, 404);
  let b; try { b = await req.json(); } catch (e) { return json(req, { error: "json" }, 400); }
  const ahora = new Date().toISOString();

  if (url.pathname === "/suscribir") {
    if (!validoSub(b.sub)) return json(req, { error: "suscripción inválida" }, 400);
    const diario = b.diario ? 1 : 0, logros = b.logros ? 1 : 0, resumen = b.resumen ? 1 : 0;
    if (b.anterior && b.anterior !== b.sub.endpoint) await env.DB.prepare("DELETE FROM subs WHERE endpoint = ?").bind(String(b.anterior)).run();
    if (!diario && !logros && !resumen) { await env.DB.prepare("DELETE FROM subs WHERE endpoint = ?").bind(b.sub.endpoint).run(); return json(req, { ok: true, baja: true }); }
    const tz = typeof b.tz === "string" && b.tz.length < 60 ? b.tz : TZ_DEF;
    await env.DB.prepare(`INSERT INTO subs (endpoint,p256dh,auth,tz,diario,hora,logros,resumen,hecho,racha,racha_inicio,creado,actualizado)
      VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?12)
      ON CONFLICT(endpoint) DO UPDATE SET p256dh=?2,auth=?3,tz=?4,diario=?5,hora=?6,logros=?7,resumen=?8,
        hecho=COALESCE(?9,hecho),racha=COALESCE(?10,racha),racha_inicio=COALESCE(?11,racha_inicio),actualizado=?12`)
      .bind(b.sub.endpoint, b.sub.keys.p256dh, b.sub.keys.auth, tz, diario, hora(b.hora), logros, resumen, fechaOk(b.hecho), Number.isInteger(b.racha) ? b.racha : null, fechaOk(b.inicio), ahora).run();
    return json(req, { ok: true });
  }
  if (url.pathname === "/hecho") {
    const f = fechaOk(b.fecha); if (!f || typeof b.endpoint !== "string") return json(req, { error: "datos" }, 400);
    await env.DB.prepare("UPDATE subs SET hecho=?2, racha=?3, racha_inicio=?4, actualizado=?5 WHERE endpoint=?1")
      .bind(b.endpoint, f, Number.isInteger(b.racha) ? b.racha : 0, fechaOk(b.inicio), ahora).run();
    return json(req, { ok: true });
  }
  if (url.pathname === "/baja") {
    if (typeof b.endpoint === "string") await env.DB.prepare("DELETE FROM subs WHERE endpoint = ?").bind(b.endpoint).run();
    return json(req, { ok: true });
  }
  if (url.pathname === "/probar") {
    const fila = typeof b.endpoint === "string" ? await env.DB.prepare("SELECT * FROM subs WHERE endpoint = ?").bind(b.endpoint).first() : null;
    if (!fila) return json(req, { error: "no suscripto" }, 404);
    return json(req, { ok: (await enviar(env, fila, MENSAJES.prueba())) === "ok" });
  }
  return json(req, { error: "no encontrado" }, 404);
}

/* Decide qué aviso le toca a cada persona ahora (como mucho uno por pasada) */
export function decidir(f, ahora = new Date()) {
  const L = local(f.tz, ahora);
  const hechoHoy = f.hecho === L.fecha;
  const otroHoy = f.env_dia === L.fecha || f.env_diario === L.fecha; // ya recibió hoy algún aviso
  if (f.diario && !hechoHoy && L.hhmm >= (f.hora || "21:00") && f.env_diario !== L.fecha) return { tipo: "diario", L };
  const h = hito(f.racha || 0), clave = `${f.racha_inicio}|${h}`;
  const rachaViva = f.hecho === L.fecha || f.hecho === addDays(L.fecha, -1);
  if (f.logros && h && rachaViva && f.env_logro !== clave && !otroHoy && L.hhmm >= "08:00" && L.hhmm < "22:30") return { tipo: "logro", L, clave, h };
  /* Resumen: domingo desde las 18 (si ya completó el día o no usa el recordatorio) o lunes desde las 10 */
  let sem = null;
  if (L.dow === 6 && L.hhmm >= "18:00" && (hechoHoy || !f.diario)) sem = lunes(L.fecha, L.dow);
  else if (L.dow === 0 && L.hhmm >= "10:00" && L.hhmm < "22:00") sem = addDays(L.fecha, -7);
  if (f.resumen && sem && f.env_resumen !== sem && !otroHoy) return { tipo: "resumen", L, sem };
  return null;
}

async function revisar(env) {
  const { results } = await env.DB.prepare("SELECT * FROM subs WHERE diario=1 OR logros=1 OR resumen=1").all();
  const tareas = [];
  for (const f of results || []) {
    const d = decidir(f); if (!d) continue;
    tareas.push((async () => {
      let msg, upd;
      if (d.tipo === "diario") { msg = MENSAJES.diario(); upd = env.DB.prepare("UPDATE subs SET env_diario=?2 WHERE endpoint=?1").bind(f.endpoint, d.L.fecha); }
      else if (d.tipo === "logro") { msg = MENSAJES.logro(d.h); upd = env.DB.prepare("UPDATE subs SET env_logro=?2, env_dia=?3 WHERE endpoint=?1").bind(f.endpoint, d.clave, d.L.fecha); }
      else { msg = MENSAJES.resumen(); upd = env.DB.prepare("UPDATE subs SET env_resumen=?2, env_dia=?3 WHERE endpoint=?1").bind(f.endpoint, d.sem, d.L.fecha); }
      await upd.run(); // se marca antes de enviar para no repetir nunca el mismo aviso
      await enviar(env, f, msg);
    })());
  }
  await Promise.allSettled(tareas);
}

export default {
  fetch: (req, env) => api(req, env).catch(e => { console.log(e); return json(req, { error: "interno" }, 500); }),
  scheduled: (ev, env, ctx) => ctx.waitUntil(revisar(env))
};
