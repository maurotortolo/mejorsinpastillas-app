# Servidor de alertas (notificaciones push)

Cloudflare Worker que guarda la suscripción push de cada teléfono y, cada 5 minutos, manda los avisos que correspondan:

- **Recordatorio diario**, a la hora elegida, solo si ese día no se completó La salud de mi día.
- **Celebración de logros**, a los 3, 7, 14, 21 y 30 días seguidos (y después cada 30).
- **Resumen semanal**, el domingo desde las 18 (si ya completó el día) o el lunes desde las 10.

No recibe datos de salud: solo las preferencias de alertas, la zona horaria y la fecha del último día completado.
Las claves VAPID las genera el propio servidor la primera vez y las guarda en su base de datos D1.

Se publica solo con GitHub Actions (`.github/workflows/servidor-alertas.yml`) cuando el repositorio tiene el secreto `CLOUDFLARE_API_TOKEN`. Al terminar, el flujo escribe la dirección del servidor en `alertas/push.js`.
