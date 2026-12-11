/* Mejor Sin Pastillas · dictado por voz.
   Agrega un botón "Dictar" debajo de cada cuadro de texto libre de la app (textarea y campos de texto).
   No lo pone en números, nombres de persona, listas de pacientes ni copias de seguridad.
   Usa el reconocimiento de voz del navegador. Si el teléfono no lo permite, explica cómo dictar con el micrófono del teclado.
   No guarda nada por su cuenta: escribe en el campo y avisa con los eventos input y change, así cada herramienta guarda como siempre. */
(function(){
"use strict";
var me=document.currentScript,EXTRA=(me&&me.getAttribute("data-inputs"))||"";
var SKIP=["bkIn","pasteIn"],NAMES=["cName","pName","prof","nameIn","nameEd","mVoz"]; /* copias de seguridad y mensajes pegados: no se dictan */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
var MIC='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
var css=document.createElement("style");
css.textContent=".dict{display:flex;justify-content:flex-end;margin-top:6px}"+
".dict button{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 14px;border-radius:999px;border:1px solid var(--line,#DDE1EC);background:var(--card,#fff);color:var(--navy,#25348F);font:inherit;font-size:15px;font-weight:700;cursor:pointer}"+
".dict button.on{background:#B3261E;border-color:#B3261E;color:#fff}"+
".dict button.on::before{content:'';width:9px;height:9px;border-radius:50%;background:#fff;animation:dictp 1s ease-in-out infinite}"+
".dict button.on svg{display:none}"+
"@keyframes dictp{50%{opacity:.25}}@media (prefers-reduced-motion:reduce){.dict button.on::before{animation:none}}"+
".dict-tip{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:50;background:#1C2033;color:#fff;padding:12px 16px;border-radius:14px;font-size:15px;line-height:1.35;max-width:min(92%,420px);box-shadow:0 6px 24px rgba(0,0,0,.25)}";
document.head.appendChild(css);

var tipT;
function tip(msg){var t=document.querySelector(".dict-tip");if(!t){t=document.createElement("div");t.className="dict-tip";t.setAttribute("role","status");document.body.appendChild(t);}t.textContent=msg;t.style.display="block";clearTimeout(tipT);tipT=setTimeout(function(){t.style.display="none";},5500);}
function keyboardTip(){tip("Para dictar, tocá el cuadro de texto y después el micrófono 🎤 del teclado (abajo, a la derecha o a la izquierda de la barra espaciadora).");}
function fire(el){el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}));}

var rec=null,cur=null;
function stop(){if(rec){try{rec.stop();}catch(e){}}}
function setOn(b,on){b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");b.lastChild.textContent=on?"Escuchando… tocá para terminar":"Dictar";}
function start(el,btn){
  if(!SR){el.focus();keyboardTip();return;}
  if(cur){var same=cur.el===el;stop();if(same)return;}
  var r=new SR();r.lang="es-AR";r.continuous=true;r.interimResults=true;
  var base=el.value,sep=base&&!/\s$/.test(base)?" ":"",done="";
  function cap(t){var b=(base+sep+done).trim();return (!b||/[.!?]$/.test(b))?t.charAt(0).toUpperCase()+t.slice(1):t;}
  r.onresult=function(e){var interim="";for(var i=e.resultIndex;i<e.results.length;i++){var t=e.results[i][0].transcript;if(e.results[i].isFinal){t=t.trim();if(t)done+=(done?" ":"")+cap(t);}else interim+=t;}
    var txt=base+sep+done+(interim?(done?" ":"")+interim.trim():"");if(el.maxLength>0)txt=txt.slice(0,el.maxLength);el.value=txt;el.dispatchEvent(new Event("input",{bubbles:true}));};
  r.onerror=function(e){if(e.error==="not-allowed"||e.error==="service-not-allowed")keyboardTip();else if(e.error==="no-speech")tip("No te escuché. Tocá Dictar y hablá cerca del teléfono.");else if(e.error!=="aborted")keyboardTip();};
  r.onend=function(){el.value=base+sep+done;if(!done)el.value=base;fire(el);setOn(btn,false);if(cur&&cur.r===r){cur=null;rec=null;}};
  try{r.start();}catch(x){keyboardTip();return;}
  rec=r;cur={el:el,r:r};setOn(btn,true);
}
function dictable(el){
  if(SKIP.indexOf(el.id)>=0||el.disabled||el.readOnly||el.getAttribute("data-nodictado")!=null)return false;
  if(el.tagName==="TEXTAREA")return true;
  var ac=(el.getAttribute("autocomplete")||"").toLowerCase();
  if(el.getAttribute("inputmode")||el.getAttribute("list")||/name/.test(ac)||/^nm_/.test(el.id)||NAMES.indexOf(el.id)>=0)return false;
  if(el.maxLength>0&&el.maxLength<=30)return false;
  var pc=el.parentElement&&getComputedStyle(el.parentElement);if(pc&&/flex/.test(pc.display)&&!/column/.test(pc.flexDirection))return false; /* campo dentro de una fila: no hay lugar abajo */
  return true;
}
function attach(el){
  if(el.__dict||!dictable(el))return;
  el.__dict=true;
  var w=document.createElement("div");w.className="dict";
  var b=document.createElement("button");b.type="button";b.innerHTML=MIC+"<span>Dictar</span>";
  b.setAttribute("aria-label","Dictar con la voz en este campo");b.setAttribute("aria-pressed","false");
  b.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();start(el,b);});
  w.appendChild(b);el.insertAdjacentElement("afterend",w);
}
function scan(){
  document.querySelectorAll('textarea,input[type="text"]'+(EXTRA?","+EXTRA:"")).forEach(attach);
  if(cur&&!cur.el.isConnected)stop(); /* se cerró la pantalla mientras se dictaba */
}
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")stop();});
scan();
})();
