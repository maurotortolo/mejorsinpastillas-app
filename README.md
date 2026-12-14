# Mejor sin pastillas · App

Herramientas digitales del *Cuaderno de trabajo para nuevos hábitos* (Dr. Mauro Tortolo).

- `index.html`: portada de la app.
- `habitos/`: Formando hábitos, con acceso a Tus valores y Batallas mentales.
- `valores/`: la casa del cuaderno con los tres SER en los cimientos (clave `msp_valores_v1`; `dims` guarda `ser`, `det` y `porque`). Batallas mentales la lee.
- `batallas/`: Batallas mentales, guía de cinco pasos para el momento de la tentación, registro y evolución (clave `msp_batallas_v1`; `regs` guarda cada batalla y `cur` la que está en curso).
- `entrenamiento/`: Registro de mi entrenamiento, con acceso a fuerza y cardio.
- `fuerza/`: registro de entrenamiento de fuerza (clave `msp_fuerza_v1`).
- `cardio/`: registro mensual de cardio (clave `msp_cardio_v1`; `months` guarda promedios y mejor sesión de cada mes; `sessions` queda de la primera versión y se convierte sola).
- `planilla/`: La salud de mi día, registro diario de hábitos con vista semanal (La salud de mi semana) (clave `msp_planilla_v1`).
- `presion/`: registro de presión arterial (clave `msp_presion_v1`; `regs` guarda cada medición con fecha, hora, 1ª y 2ª medición, pulso y comentarios).
- `diario/`: Mi diario, basado en El Diario de los 6 Minutos (Dominik Spenst): rutina de la mañana y de la noche, tres cuadros cada una con dictado y explicación, Releer, Evolución y la guía breve («Conocé más») (clave `msp_diario_v1`; `d` guarda cada día con `grat`, `dia`, `afir`, `buena`, `mejor`, `lindas`).
- `examenes/`: los 12 mini exámenes del Anexo (clave `msp_examenes_v1`, solo guarda resultados).
- `sw.js`: funcionamiento sin conexión. Al publicar una versión nueva, cambiar `VERSION`.

Los datos de cada persona se guardan solo en su teléfono (localStorage, clave `msp_fuerza_v1`). Nunca renombrar claves ni borrar campos guardados: las versiones nuevas deben convertir los datos viejos (función `migrate`).

## Botón de envío (regla para todas las herramientas)
Todo envío al médico usa un único botón verde de ancho completo con el texto **"Enviar a Mauro por WhatsApp"** (`style="width:100%;background:#25D366;color:#fff;padding:16px;font-size:19px"`), con una línea corta debajo que dice qué le llega y "Vos decidís si lo mandás". Pide nombre y apellido en una hoja ("Enviar a Mauro") y abre `wa.me/5493462306304` con el texto armado.
Dónde va: Salud de mi día → Evolución · Formando hábitos → Tus valores, Batallas mentales y toda herramienta nueva de ese apartado · Fuerza → debajo de "Pegar marcas de mi entrenador" · Cardio → Evolución · Presión → Anotar, justo debajo de Guardar medición · Exámenes · Mis comidas → panel fijo de la base.
