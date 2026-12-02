-- Una fila por teléfono suscripto. No guarda datos de salud: solo preferencias de alertas y la fecha del último día completado.
CREATE TABLE IF NOT EXISTS subs (
  endpoint TEXT PRIMARY KEY,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  tz TEXT,
  diario INTEGER DEFAULT 0,
  hora TEXT DEFAULT '21:00',
  logros INTEGER DEFAULT 0,
  resumen INTEGER DEFAULT 0,
  hecho TEXT,
  racha INTEGER DEFAULT 0,
  racha_inicio TEXT,
  env_dia TEXT,
  env_diario TEXT,
  env_logro TEXT,
  env_resumen TEXT,
  creado TEXT,
  actualizado TEXT
);

-- Configuración del servidor (claves VAPID generadas automáticamente).
CREATE TABLE IF NOT EXISTS config (
  k TEXT PRIMARY KEY,
  v TEXT NOT NULL
);
