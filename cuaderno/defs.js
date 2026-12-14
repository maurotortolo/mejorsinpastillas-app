/* Mejor Sin Pastillas · Cuaderno de trabajo: Los cimientos y La obra.
   Define cada actividad del cuaderno que vive en cuaderno/ (las demás tienen su propia carpeta: futuro, valores, puente, consolas, batallas).
   Lo usan cuaderno/index.html (para mostrarlas y editarlas) y habitos/index.html (para la lista y el estado de cada una).
   Datos: localStorage "msp_cuaderno_v1" = {v, a:{actividad:{conjunto:[{campo:valor, d:fecha}], f:fecha}}, name, lastBackup}.
   Excepciones: las frases ancla y el nombre de la voz interior se guardan en "msp_batallas_v1" (anclas, voz), para que Batallas mentales las use. */
(function(){
"use strict";
var KEY="msp_cuaderno_v1",BKEY="msp_batallas_v1";
var EMO=["Aburrimiento","Cansancio","Enojo","Tristeza","Estrés","Ansiedad","Soledad","Hambre real"];
var A=[
/* ---------- LOS CIMIENTOS ---------- */
{id:"dolor",sec:"cim",t:"Primer faro: tu dolor",d:"Lo que te duele señala lo que de verdad te importa.",
 ic:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/><path d="M12 7.4 10.6 11l2.8 2-1.4 3.2"/>',
 intro:"¿Qué te duele? No me refiero a un dolor físico, sino a aquello de tu vida que te inquieta, te frustra, te angustia o preferís no mirar. Como dice Manuela O'Connell, <i>si hay dolor, hay valor</i>. El dolor señala lo que de verdad te importa.",
 priv:true,
 ej:"<b>Un ejemplo.</b> <i>“Me duele no tener energía para jugar con mis nietos.”</i> Detrás de ese dolor hay un valor: <i>“Quiero ser un abuelo presente, ágil y con ganas de compartir.”</i>",
 sets:[{k:"g",n:1,fields:[
   {k:"duele",l:"¿Qué situación de tu vida actual te duele, te preocupa o te frustra?",rows:4},
   {k:"distinto",l:"¿Qué te gustaría que fuera distinto?",rows:3},
   {k:"valor",l:"Si ese dolor fuera una señal, ¿qué te dice sobre lo que valorás?",rows:3}]}],
 nota:"Si lo que aparece es muy intenso o te desborda, no lo transites solo. Un psicólogo o una psicóloga con experiencia en este trabajo puede acompañarte.",
 libro:"<i>La mejor motivación. ¿Qué persona querés ser?</i> y <i>Descubrí tus valores</i>",
 next:{h:"../futuro/",b:"Segundo faro",s:"Conectate con tu yo futuro."}},

/* ---------- LA OBRA ---------- */
{id:"ladrillos",sec:"obra",t:"Elegí tus ladrillos",d:"Los hábitos que querés sumar en cada pilar, y por cuáles empezar.",
 ic:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9.7h18M3 14.3h18M9 5v4.7M15 5v4.7M6 9.7v4.6M12 9.7v4.6M18 9.7v4.6M9 14.3V19M15 14.3V19"/>',
 intro:"¿Qué hábitos saludables querés integrar a tu vida? Cada pilar corresponde a un capítulo de la Segunda Parte del libro. Te recomiendo haberlo leído antes de completar esta página.",
 ej:"<b>Sé preciso.</b> No escribas solo <i>caminar más</i> o <i>hacer ejercicio</i>, sino hábitos concretos, como <i>caminar entre cinco y diez mil pasos por día</i>, <i>entrenar fuerza tres veces por semana</i> o <i>cenar una hora más temprano</i>.",
 box:"<b>¿Por dónde empiezo?</b> Como en el arca de Noé, empezá por los elefantes: los hábitos de mayor impacto para tu salud y que hoy estás en condiciones de sumar. Tocá la estrella ☆ de uno a tres hábitos para empezar. Los demás pueden esperar su turno.<br><i>Del libro: ¿Cómo empezar? Primero los elefantes.</i>",
 sets:[
  {k:"nut",t:"Nutrición apropiada",n:3,lbl:"Hábito",star:true,add:"Agregar otro hábito",fields:[{k:"t",rows:2,ph:"Por ejemplo: cenar antes de las 20 h"}]},
  {k:"fis",t:"Entrenamiento físico",n:3,lbl:"Hábito",star:true,add:"Agregar otro hábito",fields:[{k:"t",rows:2,ph:"Por ejemplo: entrenar fuerza tres veces por semana"}]},
  {k:"men",t:"Entrenamiento mental",n:2,lbl:"Hábito",star:true,add:"Agregar otro hábito",fields:[{k:"t",rows:2,ph:"Por ejemplo: meditar 10 minutos al despertar"}]},
  {k:"nat",t:"Conexión natural",n:2,lbl:"Hábito",star:true,add:"Agregar otro hábito",fields:[{k:"t",rows:2,ph:"Por ejemplo: 15 minutos de sol por la mañana"}]},
  {k:"soc",t:"Conexión social",n:2,lbl:"Hábito",star:true,add:"Agregar otro hábito",fields:[{k:"t",rows:2,ph:"Por ejemplo: cenar con amigos una vez por semana"}]}],
 libro:"la Segunda Parte, un capítulo por pilar",
 next:{h:"#acciones",b:"Siguiente",s:"Acciones comprometidas para tus hábitos con estrella."}},

{id:"acciones",sec:"obra",t:"Acciones comprometidas",d:"Qué, cuándo y dónde: tus reuniones de salud.",
 ic:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 9h16M8 3v4M16 3v4M9 14.5l2 2 4-4"/>',
 intro:"Un hábito se construye con acciones concretas. Para cada hábito que marcaste con estrella, detallá las actividades y decisiones que lo van a hacer posible. Cuando corresponda, indicá días y horarios: tratalas como <i>reuniones de salud</i>, con un lugar fijo en tu agenda.",
 ej:"<b>Ejemplo.</b> Nuevo hábito: cenar antes de las 20 h.<ul><li>Cocinar más al mediodía para que sobre para la noche, así solo tengo que calentarlo.</li><li>Acordar con mi pareja cenar antes que nuestros hijos, que vuelven tarde de sus actividades, y después acompañarlos en la mesa sin comer.</li></ul>",
 sets:[{k:"g",n:3,pre:"hab",add:"Agregar otro hábito",fields:[
   {k:"hab",l:"Nuevo hábito",rows:2},
   {k:"acc",l:"Acciones comprometidas (qué, cuándo y dónde)",rows:4}]}],
 libro:"<i>Claves para construir nuevos hábitos</i>",
 next:{h:"#cuando",b:"Siguiente",s:"Cuando… entonces…"}},

{id:"cuando",sec:"obra",t:"Cuando… entonces…",d:"Decidí de antemano qué vas a hacer en cada situación.",
 ic:'<path d="M4 7h6v10H4zM13 12h7M17 8.5l3.5 3.5-3.5 3.5"/>',
 intro:"Decidir de antemano qué vas a hacer en una situación concreta aumenta mucho la probabilidad de que lo hagas. Se las llama <i>intenciones de implementación</i>. Aplicalo para los hábitos que más te cuestan.",
 ej:"<b>Ejemplos.</b><ul><li><i>Cuando</i> termine de cenar, <i>entonces</i> salgo a caminar 15 minutos.</li><li><i>Cuando</i> me levante, después del baño y antes de cualquier otra cosa, <i>entonces</i> medito 5 minutos.</li><li><i>Cuando</i> me vaya a dormir, <i>entonces</i> dejo lista la vianda del día siguiente.</li><li><i>Cuando</i> me toque gimnasio, <i>entonces</i> llevo la ropa de entrenar al trabajo.</li></ul>",
 sets:[{k:"g",n:3,add:"Agregar otra",fields:[
   {k:"cuando",l:"Cuando…",rows:2},
   {k:"entonces",l:"entonces…",rows:2}]}],
 libro:"<i>Claves para construir nuevos hábitos</i>",
 next:{h:"#minima",b:"Siguiente",s:"Tu versión mínima."}},

{id:"minima",sec:"obra",t:"Tu versión mínima",d:"Para los días en que no podés con todo.",
 ic:'<rect x="3" y="8" width="16" height="8" rx="2"/><path d="M21 11v2M6 11v2"/>',
 intro:"Habrá días en que no puedas con todo, por cansancio, por trabajo o por imprevistos. Para esos días, definí de antemano una versión mínima de tus hábitos más importantes, que lleve poco tiempo y poco esfuerzo. Sostener el hábito en su mínima expresión es mucho mejor que abandonarlo y empezar de cero.",
 ej:"<b>Ejemplos.</b> En vez de ir al gimnasio, 10 sentadillas, 10 flexiones y 10 remos con una mochila en casa. En vez de 10.000 pasos, una vuelta a la manzana. En vez de 20 minutos de meditación, dos.",
 sets:[{k:"g",n:3,pre:"hab",add:"Agregar otro hábito",fields:[
   {k:"hab",l:"Hábito importante",rows:2},
   {k:"min",l:"Mi versión mínima (para los días difíciles)",rows:2}]}],
 libro:"<i>Claves para construir nuevos hábitos</i>",
 next:{h:"#oasis",b:"Siguiente",s:"Tu oasis grupal."}},

{id:"oasis",sec:"obra",t:"Tu oasis grupal",d:"Un cambio para hacer junto a los tuyos.",
 ic:'<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="8" r="3"/><path d="M2.5 20c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5M11 20c0-3 2.5-5.5 5.5-5.5S22 17 22 20"/>',
 intro:"Somos seres ultrasociales y tendemos a imitar lo que hace nuestro grupo. Por eso, una de las claves es crear, junto a los tuyos, un pequeño entorno donde sea más fácil sostener los buenos hábitos: un oasis grupal.<br><br>Pensá en tu pareja, tu familia, tus amigos o tus compañeros de trabajo. ¿Quién podría acompañarte? Proponele un cambio para hacer juntos. Que sea específico y realista. Puede ser pequeño.",
 ej:"<b>Ejemplos.</b><ul><li>Caminemos juntos 30 minutos los lunes, miércoles y viernes a las 19 h.</li><li>Dejemos de comprar gaseosas, pan y galletitas durante los próximos 60 días.</li><li>Vayamos juntos al gimnasio dos veces por semana.</li><li>Empecemos a cenar 15 minutos antes, al menos de lunes a viernes.</li><li>Meditemos 5 minutos por día, y cada uno manda un tilde al grupo de WhatsApp cuando lo hace.</li></ul>",
 sets:[{k:"g",n:2,add:"Agregar otro compañero",fields:[
   {k:"comp",l:"Compañero/a de cambio",ty:"short"},
   {k:"cambio",l:"Cambio propuesto",rows:3},
   {k:"ya",l:"Ya se lo propuse",ty:"chk"}]}],
 libro:"<i>Conexión social</i> y <i>Claves para construir nuevos hábitos</i>",
 next:{h:"#entorno",b:"Siguiente",s:"Arquitecto de tu entorno."}},

{id:"entorno",sec:"obra",t:"Arquitecto de tu entorno",d:"Que lo saludable esté a mano y lo demás cueste.",
 ic:'<path d="M3 11 12 4l9 7M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/>',
 intro:"El entorno siempre influye en lo que hacemos. Lo que está a la vista y a mano se hace más; lo que cuesta conseguir, menos. Podés usar esto a tu favor.",
 sets:[
  {k:"fac",t:"Un entorno que <i>facilite</i> los hábitos que buscás",n:2,add:"Agregar otro",
   ej:"<b>Ejemplo.</b> <i>Hábito que me cuesta cumplir:</i> entrenar fuerza regularmente. <i>¿Por qué me cuesta?</i> Muchas veces, a la hora del gimnasio, estoy en el trabajo con asuntos que no puedo postergar. <i>¿Qué puedo cambiar en mi entorno?</i> Tener una pesa rusa en la oficina y hacer una sesión corta en alguna pausa.",
   fields:[{k:"hab",l:"Hábito que me cuesta cumplir",rows:2},{k:"porq",l:"¿Por qué me cuesta?",rows:2},{k:"cambio",l:"¿Qué puedo cambiar en mi entorno para hacerlo más fácil?",rows:3}]},
  {k:"dif",t:"Un entorno que <i>dificulte</i> los hábitos que no te ayudan",n:2,add:"Agregar otro",
   ej:"<b>Ejemplo.</b> <i>Hábito que quiero dejar:</i> engancharme con el celular antes de dormir. <i>¿Por qué me cuesta dejarlo?</i> El contenido es accesible, gratificante e infinito. <i>¿Qué puedo cambiar?</i> Dejar el celular cargando en otra habitación, usar un despertador común y tener a mano un libro que me guste.",
   fields:[{k:"hab",l:"Hábito que quiero dejar",rows:2},{k:"porq",l:"¿Por qué me cuesta dejarlo?",rows:2},{k:"cambio",l:"¿Qué puedo cambiar en mi entorno para hacerlo más difícil?",rows:3}]}],
 libro:"<i>Claves para construir nuevos hábitos</i>",
 next:{h:"#premio",b:"Siguiente",s:"Premio al esfuerzo."}},

{id:"premio",sec:"obra",t:"Premio al esfuerzo",d:"Uní lo que te cuesta con lo que disfrutás.",
 ic:'<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z"/>',
 intro:"Hay cosas que elegís hacer porque te acercan a quien querés ser, aunque te cuesten. Y hay otras que simplemente disfrutás. Unirlas ayuda: hacé lo que te cuesta y, mientras tanto o justo después, lo que disfrutás.",
 sets:[
  {k:"g",n:3,add:"Agregar otra fila",cols:true,fields:[{k:"cuesta",l:"Lo que elegí hacer (y me cuesta)",rows:2},{k:"disfruto",l:"Lo que disfruto",rows:2}]},
  {k:"u",t:"Uní las dos columnas",n:1,
   ej:"Buscá conexiones entre lo que te cuesta y lo que disfrutás. <b>Ejemplos:</b> escucho mi podcast favorito solo mientras camino; los días que entreno, preparo mi plato favorito de comida real; si ceno antes de las 20 h, miro un capítulo de mi serie.",
   fields:[{k:"union",l:"Tus uniones",rows:4}]}],
 libro:"<i>Claves para construir nuevos hábitos</i>",
 next:{h:"#obstaculos",b:"Siguiente",s:"Superá los obstáculos antes de que aparezcan."}},

{id:"obstaculos",sec:"obra",t:"Superá los obstáculos antes de que aparezcan",d:"Los obstáculos previsibles, con un plan.",
 ic:'<path d="M4 20V9M20 20V9M3 11h18M3 15h18"/><path d="M8 5.5 12 3l4 2.5"/>',
 intro:"Muchos obstáculos son previsibles: pensarlos antes te da un plan.<br>Algunos ejemplos. <i>Tengo dos hijos pequeños. Mi jornada laboral es muy extensa. Tengo muchos eventos sociales. En mi familia nadie me acompaña.</i>",
 ej:"<b>Ejemplo. Obstáculo: dos hijos pequeños.</b><ul><li><i>¿Por qué es realmente un obstáculo?</i> Requieren mucha dedicación, quiero pasar tiempo con ellos y termino el día agotada, sin ganas de entrenar.</li><li><i>¿Qué puedo hacer para prevenirlo o reducir su impacto?</i> Dejarlos con mis padres algunas tardes y aprovechar para ir al gimnasio. Otras tardes, salir a caminar a buen ritmo con el cochecito. Aprender a entrenar con mi propio peso en casa mientras estoy con ellos.</li><li><i>¿Tiene algo bueno este obstáculo?</i> Cuidarme me da energía para hacer cosas con ellos. Y los chicos aprenden más por imitación que por instrucción: quiero ser un ejemplo.</li><li><i>¿Qué voy a hacer ahora mismo?</i> Hablar con mis padres para confirmar un par de tardes por semana y definir qué días salgo a caminar con los chicos.</li></ul>",
 sets:[{k:"g",n:2,lbl:"Obstáculo",add:"Agregar otro obstáculo",fields:[
   {k:"obs",l:"Obstáculo",rows:2},
   {k:"porq",l:"¿Por qué es realmente un obstáculo?",rows:2},
   {k:"prev",l:"¿Qué puedo hacer para prevenirlo o reducir su impacto?",rows:3},
   {k:"bueno",l:"¿Tiene algo bueno? ¿Puedo usarlo a mi favor?",rows:2},
   {k:"ahora",l:"¿Qué voy a hacer ahora mismo para que no me frene?",rows:2}]}],
 libro:"<i>Barreras y desvíos comunes</i>. Basado en el cuaderno de trabajo del libro <i>Invicto</i>, de Marcos Vázquez",
 next:{h:"#frases",b:"Siguiente",s:"Tus frases ancla."}},

{id:"frases",sec:"obra",t:"Tus frases ancla",d:"Frases propias para cuando falta motivación.",
 ic:'<circle cx="12" cy="5" r="2"/><path d="M12 7v13M8.5 11h7M5 14c0 3.5 3 6 7 6s7-2.5 7-6"/>',
 intro:"Gran parte de lo que hacemos lo guían las emociones del momento, y a veces el miedo o la pereza nos alejan de lo que elegimos. Tener a mano algunas frases propias ayuda a vencer esa resistencia.",
 ej:"<b>Ejemplos.</b> <i>“Tu salud es la base de todo lo que sos y de todo lo que podés dar.” “Este es el camino; esto es lo que en el fondo quiero hacer.” “Da el primer paso ahora.” “Viví según tus valores, no según tus impulsos.” “Estás haciendo un gran trabajo, seguí así.”</i>",
 sets:[{k:"anclas",ext:"anclas",n:3,max:6,lbl:"Frase",add:"Agregar otra frase",
   t:"¿Qué frases vas a usar cuando te falte motivación o quieras hacer algo que te aleja de tu camino?",fields:[{k:"t",rows:2}]}],
 after:"Tus frases también aparecen en <b>Batallas mentales</b>, en el momento de la tentación.",
 libro:"<i>Barreras y desvíos comunes</i>",
 next:{h:"#barreras",b:"Siguiente",s:"Barreras y desvíos."}},

{id:"barreras",sec:"obra",t:"Barreras y desvíos",d:"Tu voz interior, el trabajo, lo social, lo dulce y las batallas mentales.",hub:true,
 ic:'<path d="M12 3v18M8.5 21h7"/><path d="M6 5.5h10l2.8 2.5L16 10.5H6zM18 12.5H8l-2.8 2.5L8 17.5h10z"/>',
 intro:"En el libro te conté los cuatro patrones que más veo en el consultorio: una voz interior muy confiada o muy crítica, el trabajo por delante de la salud, los excesos en los eventos sociales y la necesidad de algo dulce. Estas actividades son para entrenarte en cada uno.",
 libro:"<i>Esa voz interior</i>, <i>“Se me complica con el trabajo”</i>, <i>“Me mata lo social”</i> y <i>“¡Necesito algo dulce!”</i>",
 grupos:[
  {t:"Esa voz interior",ic:'<path d="M4 5h16v11H9.5L5 20v-4H4z"/>',items:["vnombre","vpens","vamigo","vtropiezo"]},
  {t:"“Se me complica con el trabajo”",ic:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',items:["trabajo"]},
  {t:"“Me mata lo social”",ic:'<path d="M8 3h8l-1 7a3 3 0 0 1-6 0zM12 13v7M9 20h6"/>',items:["evento","criticas"]},
  {t:"“¡Necesito algo dulce!”",ic:'<path d="M6 12h12l-2 8H8z"/><path d="M5 12c0-3 3-5 7-5s7 2 7 5M12 4v3"/>',items:["antojo"]},
  {t:"Batallas mentales",ic:'<circle cx="7" cy="14.5" r="4.5"/><circle cx="17.5" cy="14.5" r="4.5"/><ellipse cx="17.5" cy="6.8" rx="3" ry="1.2"/>',items:["@batallas"]}],
 next:{h:"#plano",b:"Para cerrar la obra",s:"El plano de tu casa."}},

/* Barreras y desvíos: subactividades */
{id:"vnombre",sec:"barr",t:"Ponele un nombre a tu mente",g:"Esa voz interior",d:"Escuchala y respondele, sin obedecerla ni pelearla.",
 intro:"Elegí un nombre breve para tu voz interior, que no sea el tuyo. Yo bauticé <i>José</i> a la mía. La idea es ni obedecerla ni pelearla, sino escucharla y responderle.",
 voz:true,
 ej:"<b>Ejemplo.</b> <i>“Hola, José. Ya sé: ‘Llevo cuatro meses impecable, un par de excepciones no me van a mover la aguja’. Gracias por la confianza, pero conozco ese camino. Las excepciones se vuelven costumbre más rápido de lo que pensás.”</i>",
 sets:[{k:"g",n:1,add:"Agregar otra",fields:[
   {k:"dice",l:"¿Qué te dice tu voz interior con más frecuencia?",rows:3},
   {k:"resp",l:"¿Qué le responderías?",rows:3}]}],
 after:"El nombre también aparece en <b>Batallas mentales</b>.",
 libro:"<i>Esa voz interior</i>"},

{id:"vpens",sec:"barr",t:"Pensamientos que te frenan",g:"Esa voz interior",d:"Y una alternativa más útil para cada uno.",
 intro:"Algunos pensamientos aparecen una y otra vez. Escribirlos, junto con una alternativa más útil, te ayuda a no reaccionar en automático.",
 tabla:[["Esto es muy difícil.","Es difícil, y por eso lleva tiempo. Voy de a un paso a la vez."],["No tengo tiempo para esto.","Tengo tiempo si lo convierto en prioridad. Es mi reunión de salud."],["No sé qué comer ni cómo organizarme.","Nadie nace sabiendo. Puedo aprender y pedir ayuda."],["No es justo que a otros les cueste menos.","Cada cuerpo responde distinto. Me comparo solo conmigo."],["Cometí un error, soy un desastre.","Tuve un mal día, no una mala vida. Mañana vuelvo al plan."],["Odio hacer ejercicio.","Todavía no encontré la forma de moverme que disfrute. Pruebo otra, y con alguien."],["Ya lo tengo integrado; un par de excepciones no cambian nada.","Conozco ese camino. Las excepciones se vuelven costumbre."],["No funcionó, lo dejo.","Esta forma no funcionó. Pruebo otra y sigo."]],
 sets:[{k:"g",n:3,cols:true,add:"Agregar otro",fields:[
   {k:"pens",l:"Mi pensamiento que me frena",rows:2},
   {k:"alt",l:"Mi pensamiento alternativo",rows:2}]}],
 libro:"<i>Esa voz interior</i>"},

{id:"vamigo",sec:"barr",t:"Como tu mejor amigo",g:"Esa voz interior",d:"Respondete con la compasión que le tendrías a un amigo.",
 intro:"Vas a cometer errores en tu proceso de cambio; es inevitable. La forma en que respondas puede ser decisiva para seguir o para abandonar. Asumí tu responsabilidad, pero también perdonate.",
 sets:[{k:"g",n:1,fields:[
   {k:"dialogo",l:"Cuando cometés un error, ¿cómo es tu diálogo interior?",rows:3},
   {k:"amigo",l:"Pensá en tu mejor amigo o amiga. Imaginá que te cuenta que cometió el mismo error. ¿Qué le dirías?",rows:3},
   {k:"mensaje",l:"Mi mensaje para volver al plan",rows:4,ej:"¿Hay diferencias entre las dos respuestas? Si lo que te decís a vos es más hostil, la propuesta es reemplazarlo por una versión más compasiva. Escribí el mensaje que vas a usar la próxima vez. Algunas ideas: “El cambio es complejo y lleva tiempo. Aun haciendo mi mejor esfuerzo, es normal avanzar más lento de lo que espero y cometer errores.” “No soy un fracaso, y no hay nadie a quien culpar.” “Si hay dolor, hay valor. Esto me importa de verdad, y voy por buen camino.”"}]}],
 libro:"<i>Esa voz interior</i>"},

{id:"vtropiezo",sec:"barr",t:"Aprendé de cada tropiezo",g:"Esa voz interior",d:"En vez de castigarte, prepará el terreno para la próxima.",
 intro:"Pensá en las causas de tus errores y evitá que se repitan. Por ejemplo, llegaste a casa después del trabajo, no tenías nada para cocinar y pediste empanadas. En vez de castigarte, prepará el terreno para la próxima vez.",
 sets:[{k:"r",n:1,reg:true,lbl:"Tropiezo",add:"Anotar otro tropiezo",fields:[
   {k:"trop",l:"Tropiezo",rows:2},
   {k:"fact",l:"¿Qué factores contribuyeron?",rows:2},
   {k:"plan",l:"¿Qué voy a hacer para que no se repita?",rows:2}]}],
 libro:"<i>Esa voz interior</i>"},

{id:"trabajo",sec:"barr",t:"Dilemas salud-trabajo",g:"“Se me complica con el trabajo”",d:"Antes de postergar tu salud, las tres preguntas.",
 intro:"Muchas veces postergamos la salud por asuntos laborales que, en la mayoría de los casos, no son urgentes. Escribir sobre estos dilemas te ayuda a decidir mejor.",
 box:"Antes de postergar, hacete las tres preguntas: <b>¿es realmente urgente? ¿Puede hacerlo otra persona? ¿Puede esperar unas horas?</b>",
 sets:[{k:"r",n:1,reg:true,lbl:"Dilema",add:"Anotar otro dilema",fields:[
   {k:"sit",l:"Situación laboral que te hizo pensar en postergar tu salud",ph:"Ej.: reunión con un cliente",rows:2},
   {k:"hab",l:"Hábito que quisiste postergar",ph:"Ej.: gimnasio, cenar temprano",rows:2},
   {k:"voz",l:"¿Qué te decía tu voz interior?",ph:"Ej.: “Mejor entreno mañana”",rows:2},
   {k:"resol",l:"¿Cómo lo resolviste? ¿Usaste tu versión mínima?",rows:2},
   {k:"afecto",l:"Si priorizaste tu salud, ¿afectó tu trabajo de forma importante?",ty:"choice",o:["No la prioricé","No afectó","Afectó un poco","Afectó mucho"]}]}],
 sum:"trabajo",
 libro:"<i>“Se me complica con el trabajo”</i>"},

{id:"evento",sec:"barr",t:"Tu experimento en el próximo evento",g:"“Me mata lo social”",d:"Probá una nueva conducta y registrá cómo te fue.",
 intro:"Muchas personas sienten que en un cumpleaños, un asado o una peña <i>no pueden</i> comer distinto, o que si lo hacen la van a pasar mal. La mejor forma de comprobarlo es probando. Antes del evento, elegí una nueva conducta y, después, registrá cómo te fue. Un registro por evento.",
 sets:[{k:"r",n:1,reg:true,lbl:"Evento",add:"Anotar otro evento",fields:[
   {k:"ev",l:"¿Qué evento?",ph:"Ej.: el cumpleaños de mi hermana",rows:1},
   {k:"cond",l:"Nueva conducta para el próximo evento",ph:"Ej.: alternar cada copa con agua, servirme una sola vez",rows:2},
   {k:"cumpli",l:"Después: ¿cuánto la cumpliste? (1 a 10)",ty:"scale"},
   {k:"paso",l:"¿Cómo la pasaste? (1 a 10)",ty:"scale"},
   {k:"cuerpo",l:"¿Notaste algo en tu cuerpo al día siguiente?",ph:"Ej.: sin hinchazón ni dolor de cabeza",rows:2},
   {k:"apr",l:"¿Qué aprendiste?",rows:2}]}],
 sum:"evento",
 libro:"<i>“Me mata lo social”</i>"},

{id:"criticas",sec:"barr",t:"Críticas e influencias de los demás",g:"“Me mata lo social”",d:"Amable pero firme.",
 intro:"Cuando cambiás, a veces aparecen resistencias en tu grupo. Otras veces no es una crítica lo que te pesa, sino sentir que decepcionás a alguien al decir que no a la torta casera o a la cerveza después del trabajo. Sé amable pero firme: contá que estás cambiando y que agradecés su ayuda. En la mayoría de los casos, nadie se decepciona.",
 sets:[{k:"g",n:1,lbl:"Situación",add:"Agregar otra situación",fields:[
   {k:"com",l:"¿Qué comentario, crítica o situación con los demás te afecta?",rows:2},
   {k:"quien",l:"¿Quién lo dijo? ¿Es alguien cuya opinión es importante para vos?",rows:2},
   {k:"cierto",l:"¿Hay algo de cierto en lo que dice, o algo que te pueda ayudar?",rows:2},
   {k:"resp",l:"La próxima vez, ¿cuál es la mejor forma de responder?",rows:2}]}],
 libro:"<i>“Me mata lo social”</i>"},

{id:"antojo",sec:"barr",t:"¿Hambre o antojo?",g:"“¡Necesito algo dulce!”",d:"Frená, respirá y registrá lo que pasa.",
 intro:"La próxima vez que sientas ganas de comer, frená, respirá profundo tres veces y registrá lo que pasa. Con el tiempo, este ejercicio te ayuda a distinguir el hambre real de una emoción que pide alivio.",
 sets:[{k:"r",n:1,reg:true,hora:true,lbl:"Registro",add:"Anotar otra vez",fields:[
   {k:"golpe",l:"¿Apareció de golpe o fue creciendo de a poco?",ty:"choice",o:["De golpe","De a poco"]},
   {k:"real",l:"¿Te conformarías con comida real, como carne con verduras?",ty:"choice",o:["Sí","No"]},
   {k:"emo",l:"¿Qué emoción había detrás?",ty:"chips",o:EMO},
   {k:"emot",l:"Si querés, contalo con tus palabras",rows:2},
   {k:"hice",l:"¿Qué hiciste? ¿Cómo bajó la ola?",rows:2}]}],
 sum:"antojo",
 libro:"<i>“¡Necesito algo dulce!”</i>"},

{id:"plano",sec:"obra",t:"El plano de tu casa",d:"Todo lo anterior en una sola hoja, para tener a la vista.",
 ic:'<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 10h8v10M11 14h10M15 4v6"/>',
 plano:true,
 intro:"Es el resumen de todo lo anterior en una sola hoja. Sacale una captura y ponela donde la veas todos los días, como el fondo de pantalla del celular, o imprimila para la heladera o el espejo del baño. Los recordatorios ayudan mucho a sostener la motivación y a vencer tentaciones.",
 sets:[{k:"g",n:1,fields:[
   {k:"donde",l:"¿Dónde vas a poner tus recordatorios?",rows:2},
   {k:"alarma",l:"Puse una alarma semanal para repasar mis valores y mis hábitos.",ty:"chk"}]}],
 libro:"<i>Claves para construir nuevos hábitos</i>"}
];
var BY={};A.forEach(function(a){BY[a.id]=a;});

function ld(k){try{return JSON.parse(localStorage.getItem(k)||"null");}catch(e){return null;}}
function migrate(x){if(!x||typeof x!=="object")x={};if(!x.v)x.v=1;if(!x.a||typeof x.a!=="object")x.a={};return x;}
function load(){return migrate(ld(KEY));}
function filled(o,fields){return !!o&&fields.some(function(f){var v=o[f.k];return f.ty==="chk"?false:Array.isArray(v)?v.length>0:!!(v&&String(v).trim());});}
/* Bloques escritos de un conjunto (sin contar los vacíos) */
function bloques(S,a,s){
  if(s.ext==="anclas"){var b=ld(BKEY);return b&&Array.isArray(b.anclas)?b.anclas.filter(function(t){return t&&String(t).trim();}).map(function(t){return {t:t};}):[];}
  var d=S.a[a.id]&&S.a[a.id][s.k];return Array.isArray(d)?d.filter(function(o){return filled(o,s.fields);}):[];
}
function estrellas(S){var r=[];var L=BY.ladrillos;L.sets.forEach(function(s){bloques(S,L,s).forEach(function(o){if(o.s&&o.t&&o.t.trim())r.push({p:s.t,t:o.t.trim()});});});return r;}
function n(a,S){var t=0;(a.sets||[]).forEach(function(s){t+=bloques(S,a,s).length;});if(a.voz){var b=ld(BKEY);if(b&&b.voz)t++;}return t;}
function plural(x,s,p){return x+" "+(x===1?s:p);}
/* Línea de estado para la lista de Formando hábitos */
function estado(id,S){
  S=S||load();var a=BY[id];if(!a)return "";
  if(a.hub){var subs=[];a.grupos.forEach(function(g){g.items.forEach(function(i){if(BY[i])subs.push(i);});});var k=subs.filter(function(i){return n(BY[i],S)>0;}).length;var b=ld(BKEY),bt=b&&!b.demo&&b.regs?b.regs.length:0;return k||bt?"Empezaste "+k+" de "+subs.length+" actividades"+(bt?" · "+plural(bt,"batalla","batallas"):""):"";}
  if(id==="ladrillos"){var tot=0;a.sets.forEach(function(s){tot+=bloques(S,a,s).length;});var st=estrellas(S).length;return tot?plural(tot,"hábito","hábitos")+(st?" · "+st+" con estrella":" · marcá por cuáles empezar"):"";}
  if(id==="plano"){var v=ld("msp_valores_v1"),ns=v&&v.dims?v.dims.filter(function(d){return d&&d.ser;}).length:0;return ns||estrellas(S).length?"Se arma solo con lo que vas escribiendo":"";}
  var reg=(a.sets||[]).some(function(s){return s.reg;}),x=n(a,S);
  if(!x)return "";
  if(reg)return plural(x,"registro","registros");
  if(id==="dolor"||id==="vamigo")return "Ya lo escribiste";
  return "Escribiste "+x;
}
window.MSP_CUADERNO={KEY:KEY,BKEY:BKEY,A:A,BY:BY,load:load,migrate:migrate,bloques:bloques,filled:filled,estrellas:estrellas,estado:estado,n:n};
})();
