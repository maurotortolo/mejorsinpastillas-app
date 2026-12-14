/* Mejor sin pastillas · service worker. Al publicar una versión nueva, cambiar VERSION. Nunca toca los datos guardados (localStorage). */
const VERSION = "msp-2026-12-14-8";
const FILES = ["./", "./index.html", "./habitos/", "./habitos/index.html", "./cuaderno/", "./cuaderno/index.html", "./cuaderno/defs.js", "./futuro/", "./futuro/index.html", "./registros/", "./registros/index.html", "./composicion/", "./composicion/index.html", "./valores/", "./valores/index.html", "./puente/", "./puente/index.html", "./consolas/", "./consolas/index.html", "./batallas/", "./batallas/index.html", "./entrenamiento/", "./entrenamiento/index.html", "./fuerza/", "./fuerza/index.html", "./cardio/", "./cardio/index.html", "./planilla/", "./planilla/index.html", "./presion/", "./presion/index.html", "./examenes/", "./examenes/index.html", "./comidas/", "./comidas/index.html", "./diario/", "./diario/index.html", "./alertas/", "./alertas/index.html", "./alertas/push.js", "./dictado.js", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Red primero (para recibir siempre la última versión); si no hay conexión, la copia guardada.
   Nunca devuelve una pantalla en blanco: si algo falla, prueba otra vez, luego la copia y, si no hay, un aviso. */
function limpia(r) {
  /* Safari no muestra páginas que el service worker entrega después de una redirección: se rearma la respuesta. */
  if (!r || !r.redirected) return Promise.resolve(r);
  return r.blob().then(b => new Response(b, { status: r.status, statusText: r.statusText, headers: r.headers }));
}
function guardar(req, r) {
  if (r && r.ok && r.type === "basic") { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {}); }
  return r;
}
const AVISO = '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mejor Sin Pastillas</title></head>' +
  '<body style="font-family:-apple-system,system-ui,sans-serif;background:#F5F6FA;color:#1d2440;padding:48px 24px;text-align:center">' +
  '<h1 style="color:#25348F;font-size:22px">Mejor Sin Pastillas</h1><p>No se pudo abrir la app. Revisá la conexión a internet.</p>' +
  '<p><button onclick="location.reload()" style="font-size:18px;padding:12px 24px;border:0;border-radius:12px;background:#25348F;color:#fff">Reintentar</button></p>' +
  '<p style="font-size:14px;color:#666">Tus registros siguen guardados en este teléfono.</p></body></html>';
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  /* Otros sitios (letras de Google, servidor de alertas): que los maneje el navegador directo, sin pasar por acá. */
  if (new URL(req.url).origin !== self.location.origin) return;
  const mismo = true;
  const navega = req.mode === "navigate";
  /* Mismo origen: sin caché HTTP del navegador, para que una versión publicada llegue enseguida (iPhone guardaba la anterior unos minutos). */
  /* Si la red tarda más de 6 segundos al abrir una pantalla, se muestra la copia guardada en vez de quedar en blanco. */
  const conLimite = p => !navega ? p : Promise.race([p, new Promise(ok => setTimeout(ok, 6000)).then(() => caches.match(req, { ignoreSearch: true })).then(c => c || p)]);
  const red = () => conLimite(mismo ? fetch(new Request(req.url, { cache: "no-cache", credentials: "same-origin" })).catch(() => fetch(req)) : fetch(req));
  const copia = () => caches.match(req, { ignoreSearch: true }).then(r => r || (navega ? caches.match("./") : undefined));
  e.respondWith(
    red().then(r => {
      if (navega && (!r || !r.ok)) return copia().then(c => c || r);
      return guardar(req, r);
    }).catch(() => copia())
      .then(limpia)
      .then(r => r || (navega ? new Response(AVISO, { headers: { "Content-Type": "text/html; charset=utf-8" } }) : Response.error()))
      .catch(() => navega ? new Response(AVISO, { headers: { "Content-Type": "text/html; charset=utf-8" } }) : Response.error())
  );
});

/* Notificaciones push del servidor de alertas */
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Mejor Sin Pastillas", {
    body: d.body || "", icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: d.tag || "msp", data: { url: d.url || "./" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ("navigate" in c) return c.focus().then(w => (w || c).navigate(url)).catch(() => self.clients.openWindow(url)); }
    return self.clients.openWindow(url);
  }));
});
