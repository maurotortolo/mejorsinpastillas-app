/* Mejor Sin Pastillas · notificaciones push.
   Suscribe el teléfono al servidor de alertas y le avisa cuando La salud de mi día de hoy ya está completa.
   Al servidor solo viajan las preferencias de alertas y la fecha del último día completado: ningún dato de salud. */
(function(){
"use strict";
var SERVIDOR="https://msp-alertas.mejorsinpastillas.workers.dev"; /* URL del servidor de alertas (Cloudflare Worker). Vacía = push desactivado. */
var AK="msp_alertas_v1",PK="msp_planilla_v1";
function ld(k){try{return JSON.parse(localStorage.getItem(k)||"null");}catch(e){return null;}}
function getA(){return ld(AK);}
function setA(a){try{localStorage.setItem(AK,JSON.stringify(a));}catch(e){}}
function ds(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function addDays(s,n){var p=s.split("-"),d=new Date(+p[0],+p[1]-1,+p[2]);d.setDate(d.getDate()+n);return ds(d);}
function hoy(){return ds(new Date());}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);}
function standalone(){return (window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;}

/* "pronto" (sin servidor), "instalar" (iPhone sin instalar), "no" (navegador sin push), "bloqueado", "ok" */
function soporte(){
  if(!SERVIDOR)return "pronto";
  if(!("serviceWorker" in navigator)||!("PushManager" in window)||!("Notification" in window))return isIOS()&&!standalone()?"instalar":"no";
  if(Notification.permission==="denied")return "bloqueado";
  return "ok";
}
function activo(){var a=getA();return soporte()==="ok"&&Notification.permission==="granted"&&!!(a&&a.push&&a.push.endpoint);}

/* Racha de días seguidos con La salud de mi día completada */
function racha(){
  var P=ld(PK),D=(P&&!P.demo&&P.d)||{};
  function filled(d){var e=D[d];return !!e&&typeof e==="object"&&Object.keys(e).length>0;}
  var t=hoy(),d=filled(t)?t:addDays(t,-1),n=0;
  if(!filled(d))return {n:0,hecho:null,inicio:null};
  var fin=d;while(filled(d)&&n<4000){n++;d=addDays(d,-1);}
  return {n:n,hecho:fin,inicio:addDays(d,1)};
}
function post(path,body){return fetch(SERVIDOR+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),keepalive:true}).then(function(r){if(!r.ok)throw r.status;return r.json();});}
function u8(b){b=b.replace(/-/g,"+").replace(/_/g,"/");while(b.length%4)b+="=";var s=atob(b),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a;}
function tz(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone;}catch(e){return "";}}

function suscripcion(){
  return navigator.serviceWorker.ready.then(function(reg){
    return reg.pushManager.getSubscription().then(function(sub){
      if(sub)return sub;
      return fetch(SERVIDOR+"/clave").then(function(r){return r.json();}).then(function(k){return reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(k.publicKey)});});
    });
  });
}
function sincronizar(sub){
  var a=getA();if(!a)return Promise.resolve();
  var r=racha(),j=sub.toJSON();
  var body={sub:{endpoint:j.endpoint,keys:j.keys},anterior:a.push&&a.push.endpoint,tz:tz(),
    diario:!!(a.diario&&a.diario.on),hora:(a.diario&&a.diario.hora)||"21:00",logros:!!(a.logros&&a.logros.on),resumen:!!(a.resumen&&a.resumen.on)};
  if(r.hecho){body.hecho=r.hecho;body.racha=r.n;body.inicio=r.inicio;}
  return post("/suscribir",body).then(function(){a=getA();a.push={endpoint:j.endpoint,sync:hoy(),hecho:r.hecho};setA(a);});
}

/* Llamar desde el toque del botón (el iPhone exige que el permiso se pida en respuesta a un toque) */
function activar(){
  var s=soporte();if(s!=="ok")return Promise.resolve(s);
  return Notification.requestPermission().then(function(p){
    if(p!=="granted")return "denegado";
    return suscripcion().then(sincronizar).then(function(){return "ok";});
  }).catch(function(){return "error";});
}
/* Cambió una preferencia (hora, encender o apagar): avisar al servidor si ya está suscripto */
function actualizar(){
  if(!activo())return Promise.resolve();
  return suscripcion().then(sincronizar).catch(function(){});
}
/* Avisar que hoy ya completó La salud de mi día (para no mandarle el recordatorio) */
var hT;
function reportarHecho(){
  clearTimeout(hT);
  hT=setTimeout(function(){
    if(!activo())return;var a=getA(),r=racha();
    if(r.hecho!==hoy()||a.push.hecho===hoy())return;
    post("/hecho",{endpoint:a.push.endpoint,fecha:r.hecho,racha:r.n,inicio:r.inicio}).then(function(){a=getA();a.push.hecho=r.hecho;setA(a);}).catch(function(){});
  },1500);
}
/* Al abrir la app: una vez por día renueva la suscripción; si no, informa el día completado */
function alAbrir(){
  if(!activo())return;var a=getA();
  if(a.push.sync!==hoy())suscripcion().then(sincronizar).catch(function(){});
  else reportarHecho();
}
function probar(){var a=getA();if(!activo())return Promise.resolve(false);return post("/probar",{endpoint:a.push.endpoint}).then(function(r){return !!r.ok;}).catch(function(){return false;});}

window.MSPPush={soporte:soporte,activo:activo,activar:activar,actualizar:actualizar,reportarHecho:reportarHecho,alAbrir:alAbrir,probar:probar};
})();
