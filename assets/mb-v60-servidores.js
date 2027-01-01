/* =MB= V60 (01/01/2027): ficha de cada servidor. Se abre tocando su tarjeta en Inicio.
   Los numeros salen de los .cfg de cada server: si cambia una regla alla, cambiarla tambien aca. */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,cls,text,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;if(parent)parent.append(e);return e;};
const boton=(txt,fn,p,cls)=>{const b=el('button','mb60-btn '+(cls||''),txt,p);b.type='button';b.onclick=fn;return b;};
const IP='190.181.28.38';
/* la rotacion la elige el admin: se lee de la tarjeta de novedades */
const mapas=()=>/11 mapas originales/i.test($('#mbNovedades')?.textContent||'')?'Giran los 11 mapas originales del juego.':'Los mapas cambian cada día y están en la pestaña Mapas.';
const COMBATE=[
  '**Culatazo:** clic derecho de cerca. Funciona con pistola, rifles, metralletas y escopeta; no con francotirador ni bazooka.',
  '**Vendarse:** con 50 de vida o menos, quedate agachado, quieto y sin disparar 4 segundos. Subís a 51 y se va la sangre de la pantalla. Si te pegan o te movés, se corta.',
  '**Chapas:** si matás a otro jugador de un culatazo se le cae la chapa. Pasá por encima antes de 30 segundos para juntarla. Los bots no tienen chapas.',
  '**Venganza:** es matar al último que te mató. Sale tu nombre en pantalla y queda en tu perfil.'];
const CONDUCTA='Sin trampas, insultos graves ni nicks ajenos: se castiga con expulsión o baneo.';
const F={
 ffa:{nombre:'Todos contra Todos',puerto:12203,foto:'assets/arte/mapa-ciudad-v1.webp',lema:'Cada uno por su cuenta. Todos los días.',
  datos:[['Tiempo','8 min por mapa'],['Jugadores','hasta 32'],['Vidas','sin límite']],
  partes:[
   ['Qué es',['El servidor principal. Acá se juega el ranking de la página. Hasta 10 bots acompañan cuando hay poca gente.']],
   ['Tu meta',['Ser el que más jugadores reales elimina antes de que termine el mapa.']],
   ['Cómo se juega',['Entrás, elegís tu arma y peleás contra todos. Si te matan, volvés a aparecer enseguida.',...COMBATE,'**Bombas:** en los mapas de objetivos la pone el de uniforme Aliado y la desactiva el del Eje.','**Clima:** en medio del mapa puede llegar niebla, lluvia, nieve o arena.',()=>mapas()]],
   ['Cómo se gana',['Gana el mapa el que tiene **más bajas contra jugadores reales** al terminar los 8 minutos.','Matar bots no da la victoria.','El mapa tiene que terminar y haber al menos 2 jugadores reales peleando.','Si empatan, la victoria es de los dos.']],
   ['Qué suma en la página',['Cada victoria sube tu puesto en el **Ranking**.','Para tu grado: 1 punto por baja a un jugador real, 20 por mapa ganado, 10 por hacer explotar una bomba y 15 por desactivarla.']],
   ['Reglas',[CONDUCTA,'Verificá tu nick: sin verificar, tu perfil deja de mostrarse cuando vence el plazo.']]],
  ver:['ranking','Ver el ranking'],otra:['tdm','¿Y por equipos?']},
 tdm:{nombre:'Duelo por Equipos',puerto:12205,foto:'assets/arte/tdm-sabados-v2.webp',lema:'Aliados contra Eje. Todos los días.',
  datos:[['Meta','100 bajas'],['Tiempo','10 min por mapa'],['Equipos','Aliados y Eje']],
  partes:[
   ['Qué es',['Dos equipos enfrentados, en su propio servidor. Los bots completan hasta 5 contra 5.']],
   ['Tu meta',['Que tu equipo llegue a 100 bajas antes que el otro.']],
   ['Cómo se juega',['Elegís equipo y arma, y jugás junto a tus compañeros.','**Cuidado: hay fuego amigo.** Tus balas lastiman a los de tu equipo.',...COMBATE,'**Chapa negada:** si cae la chapa de un compañero, pasá por encima para que el rival no la junte.',()=>mapas()]],
   ['Cómo se gana',['Gana el equipo que llega a **100 bajas**, o el que tiene más al terminar los **10 minutos**.','Las bombas no dan la victoria del mapa, pero suman puntos de grado.','El contador de arriba a la derecha suma los mapas que terminan con 2 o más jugadores reales.']],
   ['Qué suma en la página',['Tiene su propio ranking en **Duelo por Equipos**. No mezcla victorias con el ranking de Todos contra Todos, pero sí suma para tu grado.']],
   ['Reglas',['No dispares a tus compañeros a propósito.',CONDUCTA]]],
  ver:['sabados','Ver el ranking'],otra:['ffa','Todos contra Todos']},
 zom:{nombre:'Zombis',video:'zombis',puerto:12204,foto:'assets/mapas/mohdm6.webp',lema:'Todos juntos contra los zombis.',
  datos:[['Meta','superar la ronda 10'],['Empezás con','Colt y 500 puntos'],['Mapas','7 originales']],
  partes:[
   ['Qué es',['Acá los jugadores son un solo equipo. Cada ronda vienen más zombis y más fuertes.']],
   ['Tu meta',['Aguantar las 10 rondas. Solo se puede, pero en grupo cada baja da más puntos.']],
   ['Cómo se juega',['Matás zombis, juntás puntos y comprás con la tecla **USAR** (normalmente la E). Las armas del menú no valen: se compran ahí.','**Puntos:** 100 por baja, 150 si es a la cabeza, 300 de un culatazo con la Colt y 500 para todos al superar la ronda.','**Culatazo:** clic derecho de cerca, con la Colt y con las armas que compres; no con francotirador ni bazooka.','**Armas:** Escopeta 375, Garand 450, Thompson 750, MP44 1000 y BAR 1250. Llevás hasta 3, además de la Colt.','**Caja misteriosa (baúl rojo), 475:** da un arma al azar o 3 granadas imán, que atraen a los zombis y explotan.','**Barricadas, de 375 a 750:** abren otra parte del mapa para todos.','**Bebidas:** Segunda vida 750, Cura rápida 750, Veloz 1000, Recarga rápida 1000 y Titán 1250 (200 de vida). Se pierden al caer.','**Mejorar el arma, 2500:** hasta 5 veces cada una. Tenela en la mano.','**Regalos:** algunos zombis sueltan munición completa, puntos dobles, muerte instantánea o una bomba.','Cada golpe saca 20 de vida. Si pasás 7 segundos sin golpes, la vida vuelve sola.']],
   ['Qué viene en cada ronda',['**1 a 3:** los zombis caminan.','**4:** empiezan a correr.','**5:** solo perros, con un perro jefe.','**6 y 7:** un jefe por ronda.','**8, 9 y 10:** dos, tres y cuatro jefes. Cada jefe da 500 puntos a todos.']],
   ['Cómo se gana',['**Si superan la ronda 10, ganan el mapa** y pasan al siguiente.','Si caés, mirás a tus compañeros y volvés en la ronda siguiente.','Si caen todos, se empieza de nuevo desde la ronda 1.','Si no lo superan, al otro día toca otro mapa.']],
   ['Qué suma en la página',['Queda la ronda más alta a la que llegaste en cada mapa, si jugaste al menos la mitad de las rondas. No suma al ranking general.']],
   ['Reglas',['Entre compañeros no hay daño.',CONDUCTA]]],
  ver:['zombis','Ver récords']},
 br:{nombre:'Battle Royale',video:'battle-royale',puerto:12206,foto:'assets/mapas/mohdm3.webp',lema:'Una sola vida. Queda uno en pie.',
  datos:[['Vidas','1'],['Salud','500'],['Empezás con','pistola']],
  partes:[
   ['Qué es',['Todos saltan de un avión y pelean hasta que queda uno solo. Hay 10 bots, así que podés jugar a cualquier hora.']],
   ['Tu meta',['Ser el último con vida.']],
   ['Cómo se juega',['Un avión cruza el mapa y caés en paracaídas. Nadie te puede lastimar hasta 2 segundos después de tocar el piso.','Empezás solo con la **pistola**. Hay 14 armas repartidas por el piso y podés llevar hasta 2 armas largas.','**Chaleco:** cada uno suma 150 de protección, hasta 300.','También hay cajas de munición, y los que mueren dejan su botín.','**La zona segura se achica** durante 8 minutos. Afuera perdés vida: mirá el mapa y movete a tiempo.','**Sin vendaje:** acá no te podés curar. Con 250 de vida o menos la pantalla se mancha de sangre.','**Culatazo:** clic derecho de cerca. Funciona con pistola, rifles, metralletas y escopeta; no con francotirador ni bazooka.']],
   ['Cómo se gana',['Gana **el último que queda con vida**. Después empieza otra partida en el mapa siguiente.']],
   ['Reglas',['Si te matan, mirás hasta que termine la partida y entrás solo en la siguiente.','Podés entrar a una partida empezada durante el primer minuto. Después, esperás la próxima.','Cada uno juega solo: no hay equipos.',CONDUCTA]],
   ['Qué suma en la página',['Por ahora nada: no cambia tu ranking ni tu grado.']]]},
 due:{nombre:'Duelos 1 vs 1',puerto:12202,foto:'assets/arte/duelos-1v1-v1.webp',lema:'Dos jugadores, mano a mano. Se prende a pedido.',
  datos:[['Meta','15 bajas'],['Tiempo','10 min por mapa'],['Mapas','11 chicos']],
  partes:[
   ['Qué es',['Un servidor aparte para resolverlo entre dos. Juegan solo los habilitados; los demás pueden entrar a mirar.']],
   ['Tu meta',['Ganar más mapas que tu rival.']],
   ['Cómo se juega',['Pedí el duelo desde la pestaña **Duelos privados**: elegís rival, día y hora, y se abre WhatsApp con el mensaje listo.','Mr.Sipi prende el servidor y los habilita a los dos.','**Culatazo:** clic derecho de cerca. Funciona con pistola, rifles, metralletas y escopeta; no con francotirador ni bazooka.','Si tu rival no llegó, esperalo: el mapa no se reinicia y el contador sigue.']],
   ['Cómo se gana',['Gana el mapa el primero en llegar a **15 bajas**, o el que tiene más a los **10 minutos**.','Gana el duelo el que ganó más mapas al completar los 11.']],
   ['Qué suma en la página',['Ganar el duelo completo da **200 puntos** de grado y perderlo resta **100**. Cada baja vale 1 punto.']],
   ['Reglas',['Los 11 mapas van seguidos y contra el mismo rival, sin pausas de más de 30 minutos.',CONDUCTA]]],
  ver:['duelospriv','Pedir un duelo']}
};
const rico=(t,p)=>t.split('**').forEach((x,i)=>x&&(i%2?el('b','',x,p):p.append(x)));
let abierta=null;
function ficha(k,verVideo){
  abierta?.close();const f=F[k],d=el('dialog','mb60-dialogo mb60-ficha',undefined,document.body);abierta=d;d.setAttribute('aria-labelledby','mb60-ficha-t');
  d.addEventListener('close',()=>{d.remove();if(abierta===d)abierta=null;if(!$('dialog[open]'))document.documentElement.classList.remove('mb60-quieto');});d.addEventListener('click',e=>{if(e.target===d)d.close();});
  const c=el('header','',undefined,d);c.style.backgroundImage='linear-gradient(#08090b55,#111417),url("'+f.foto+'")';const t=el('h2','','=MB= '+f.nombre,c);t.id='mb60-ficha-t';t.tabIndex=-1;el('p','',f.lema,c);
  const x=boton('×',()=>d.close(),c,'mb60-x');x.setAttribute('aria-label','Cerrar');
  const q=el('div','mb60-ficha-cuerpo',undefined,d),n=el('dl','mb60-ficha-datos',undefined,q);for(const [r,v] of f.datos){const e=el('div','',undefined,n);el('dt','',r,e);el('dd','',v,e);}
  /* video del server: no se baja hasta que lo tocan */
  if(f.video){const s=el('section','mb60-video',undefined,q);el('h3','','Míralo en acción',s);const v=el('video','',undefined,s);v.controls=true;v.playsInline=true;v.preload='none';v.poster='assets/videos/'+f.video+'.jpg';v.src='assets/videos/'+f.video+'.mp4';v.setAttribute('aria-label','Video de '+f.nombre);el('p','','Escenas recreadas con inteligencia artificial.',s);d.addEventListener('close',()=>v.pause());}
  /* quien esta jugando: se actualiza sola mientras la ficha esta abierta */
  const j=el('section','mb60-ahora',undefined,q);el('h3','','Jugando ahora',j);const jl=el('div','',undefined,j);jl.setAttribute('aria-live','polite');let visto='';
  const ahora=()=>{const v=window.mb60Jugando?.[k],l=v?.l||[],s=(v?.est||'')+'|'+l.join('|');if(s===visto)return;visto=s;jl.replaceChildren();if(l.length){const u=el('ul','mb60-nombres',undefined,jl);l.forEach(n=>el('li','',n,u));}else el('p','',v?.est==='Apagado'?'El servidor está apagado.':v?.est==='Encendido'?'No hay nadie en este momento.':'Todavía no hay datos.',jl);};ahora();const reloj=setInterval(ahora,3000);d.addEventListener('close',()=>clearInterval(reloj));
  for(const [titulo,lineas] of f.partes){const s=el('section','',undefined,q);el('h3','',titulo,s);const l=lineas.length>1?el('ul','',undefined,s):s;for(const y of lineas)rico(typeof y==='function'?y():y,el(lineas.length>1?'li':'p','',undefined,l));}
  const e=el('section','mb60-entrar',undefined,q);el('h3','','Cómo entrar',e);el('p','','Abrí la consola del juego y escribí:',e);const o='connect '+IP+':'+f.puerto,z=el('div','mb60-ip',undefined,e);el('code','',o,z);
  const cp=boton('Copiar',async()=>{try{await navigator.clipboard.writeText(o);cp.textContent='¡Copiado!';}catch{const r=document.createRange();r.selectNodeContents($('code',z));getSelection().removeAllRanges();getSelection().addRange(r);cp.textContent='Copialo a mano';}setTimeout(()=>cp.textContent='Copiar',2000);},z);
  const a=el('div','mb60-acciones',undefined,q);if(f.ver)boton(f.ver[1],()=>{d.close();activateTab(f.ver[0]);scrollTo({top:0});},a,'fuerte');if(f.otra)boton(f.otra[1],()=>ficha(f.otra[0]),a);boton('Cerrar',()=>d.close(),a);
  document.documentElement.classList.add('mb60-quieto');d.showModal();d.scrollTop=0;t.focus({preventScroll:true});
  if(verVideo){const s=$('.mb60-video',d),v=$('video',d);if(v){d.scrollTop=s.getBoundingClientRect().top-d.getBoundingClientRect().top-12;v.focus({preventScroll:true});v.play().catch(()=>{});}}
}
function init(){
  const g=$('.mb60-servers');if(!g||$('.mb60-info',g))return;const por={12203:'ffa',12205:'tdm',12204:'zom',12206:'br'};
  for(const c of $$('.mb60-server',g)){const k=por[($('.mb60-ip code',c)?.textContent||'').split(':')[1]];if(!k)continue;
    const b=boton('Cómo se juega y cómo se gana',()=>ficha(k),undefined,'mb60-info');b.setAttribute('aria-label','Cómo se juega y cómo se gana: '+F[k].nombre);$('.mb60-ip',c).before(b);
    if(F[k].video){const w=boton('▶ Ver video',()=>ficha(k,true),undefined,'mb60-info mb60-ver');w.setAttribute('aria-label','Ver el video de '+F[k].nombre);b.before(w);}
    c.classList.add('mb60-tocable');c.addEventListener('click',e=>{if(!e.target.closest('.mb60-ip,button,a,.player-link')&&!String(getSelection()))ficha(k);});}
  const nota=$('#mb60-nota'),o=el('div','mb60-otros');el('span','','A pedido:',o);boton('Duelos 1 vs 1',()=>ficha('due'),o);(nota||g).after(o);
  const h=el('p','mb60-nota mb60-guia','Estos cuatro servidores están prendidos todos los días. Tocá uno para ver qué es, cómo se juega y cómo se gana.');g.before(h);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
