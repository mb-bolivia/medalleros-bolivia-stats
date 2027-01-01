/* =MB= V60 (31/12/2026): Inicio corto (portada, servidores, novedades, top 5), menu de 7
   y pestañas emparentadas juntas (Ranking+Armas, Torneos+Agenda+Ganadores). No toca los datos. */
(()=>{'use strict';
const IP='190.181.28.38',WSP='https://chat.whatsapp.com/EYW1Cj6iRb96XnUoNfjTMj',FB='https://www.facebook.com/share/183GuXhr2H/?mibextid=wwXIfr';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,cls,text,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;if(parent)parent.append(e);return e;};
const nf=n=>Number(n||0).toLocaleString('es-BO');
const btn=t=>$('.tab-btn[data-tab="'+t+'"]');
const ir=t=>{btn(t)?.click();scrollTo({top:0});};
const enlace=(txt,url,cls,p)=>{const a=el('a','mb60-btn '+(cls||''),txt,p);a.href=url;a.target='_blank';a.rel='noopener';return a;};
const boton=(txt,fn,cls,p)=>{const b=el('button','mb60-btn '+(cls||''),txt,p);b.type='button';b.onclick=fn;return b;};
const bloque=(p,titulo,mas,tab)=>{const s=el('section','mb60-caja',undefined,p),h=el('header','mb60-hd',undefined,s);el('h2','',titulo,h);if(mas){const b=el('button','mb60-mas',mas,h);b.type='button';if(tab)b.onclick=()=>ir(tab);s.mas=b;}return s;};

/* ---------- menu ---------- */
const GRUPOS={ranking:[['ranking','Victorias'],['anual','Por año'],['armas','Por arma'],['duelos','Comparar']],torneo:[['torneo','Torneo'],['agenda','Agenda']]};
const PADRE={anual:'ranking',armas:'ranking',duelos:'ranking',agenda:'torneo'};
function menu(){
  const nav=$('nav.tabs'),mas=$('.pv-more'),lista=$('.pv-more-menu');if(!nav||!mas)return;
  nav.classList.add('mb60-nav');
  if($('#panel-duelos')&&!btn('duelos')){const b=el('button','tab-btn','Comparar',lista);b.type='button';b.dataset.tab='duelos';b.addEventListener('click',()=>activateTab('duelos'));} /* el cara a cara no tenia boton */
  const pr=$('#panel-ranking');if(pr&&!$('#panel-anual')){const p=el('section','panel');p.id='panel-anual';const h=el('header','pv-heading',undefined,p);el('div','pv-eyebrow','MOHAA · Bolivia',h);el('h2','','Ranking por año',h);el('p','','Los 10 mejores de cada año. Cuando el año termina, su ranking queda guardado para siempre.',h);pr.after(p);
    const b=el('button','tab-btn','Ranking por año',lista);b.type='button';b.dataset.tab='anual';b.addEventListener('click',()=>activateTab('anual'));}
  const marca=el('button','mb60-marca');marca.type='button';marca.setAttribute('aria-label','Ir al inicio');marca.innerHTML='<img src="assets/logo-mb-revival.webp?v=39" alt="Medalleros Bolivia Revival" width="1000" height="389">';marca.onclick=()=>ir('inicio');
  const abrir=el('button','mb60-abrir','☰ Menú');abrir.type='button';abrir.setAttribute('aria-expanded','false');
  const cerrar=()=>{nav.classList.remove('mb60-abierto');abrir.setAttribute('aria-expanded','false');};
  abrir.onclick=()=>abrir.setAttribute('aria-expanded',String(nav.classList.toggle('mb60-abierto')));
  const nombres={inicio:'Inicio',guia:'Jugar',ranking:'Ranking',zombis:'Zombis',mapas:'Mapas','logros-premios':'Logros'};
  nav.prepend(marca,abrir);
  for(const t in nombres){const b=btn(t);if(b){b.textContent=nombres[t];mas.before(b);}}
  const otros={duelospriv:'Duelos privados',sabados:'Duelo por Equipos',ganadores:'Salón de la Fama',torneo:'Torneos',anual:'Ranking por año',armas:'Armas',duelos:'Comparar',agenda:'Agenda',admin:'Administración'};
  for(const t in otros){const b=btn(t);if(b){b.textContent=otros[t];lista.append(b);if(PADRE[t])b.hidden=true;}}
  for(const g in GRUPOS)for(const [t] of GRUPOS[g]){const p=$('#panel-'+t);if(!p)continue;const s=el('div','mb60-sub');s.setAttribute('role','group');for(const [o,n] of GRUPOS[g]){const b=el('button',o===t?'activo':'',n,s);b.type='button';b.onclick=()=>ir(o);}p.prepend(s);}
  const marcar=()=>{const a=$('.tab-btn.active')?.dataset.tab,g=PADRE[a]||a;$$('.tab-btn').forEach(b=>b.classList.toggle('mb60-on',b.dataset.tab===g));mas.classList.toggle('mb60-on',lista.contains(btn(g)));document.body.dataset.mb60Tab=a||'';};
  $$('.tab-btn').forEach(b=>b.addEventListener('click',()=>{mas.open=false;cerrar();setTimeout(marcar);}));marcar();
  const pie=$('.pv-foot'),act=$('.page-container>.sub');if(pie&&act)pie.append(act);
}

/* ---------- inicio ---------- */
let casa,vivo={},catalogo=null;
function portada(){
  const s=el('section','mb60-portada',undefined,casa);
  el('p','mb60-ceja','Comunidad boliviana de MOHAA',s);const h=el('h1','',undefined,s);h.innerHTML='Medalleros <span>Bolivia</span>';
  el('p','mb60-lema','Todos contra todos · Por equipos · Zombis · Battle Royale',s);
  const a=el('div','mb60-acciones',undefined,s);boton('Jugar ahora',()=>ir('guia'),'fuerte',a);enlace('Grupo de WhatsApp',WSP,'',a);
  const n=el('dl','mb60-cifras',undefined,s);
  for(const [clave,txt] of [['Jugadores registrados','jugadores'],['Jugadores verificados','verificados'],['Kills totales','bajas'],['Mapas registrados','mapas']]){const c=$$('.stat-box').find(b=>$('.lbl',b)?.textContent.trim()===clave),v=$('.count-up',c||document)?.dataset.target;if(c&&v){const d=el('div','',undefined,n);el('dt','',txt,d);el('dd','',nf(v),d);}}
}
function tarjeta(p,k){
  const c=el('article','mb60-server',undefined,p),f=el('div','mb60-foto',undefined,c);el('h3','',k.nombre,f);
  const m=el('div','mb60-mapa',undefined,f);el('small','',k.rotulo,m);vivo[k.id+'Mapa']=el('b','',k.mapa,m);vivo[k.id+'Foto']=f;f.style.backgroundImage='url("'+k.foto+'")';
  const d=el('div','mb60-datos',undefined,c);for(const [i,r,v] of k.datos){const x=el('div','',undefined,d);el('small','',r,x);vivo[k.id+i]=el('b','',v,x);}
  vivo[k.id+'Quien']=el('p','mb60-quien','',c);vivo[k.id+'Quien'].hidden=true;
  const q=el('div','mb60-ip',undefined,c);const dir=IP+':'+k.puerto;el('code','',dir,q);
  copiar(dir,q);
}
function copiar(dir,q){
  const b=boton('Copiar IP',async()=>{try{await navigator.clipboard.writeText(dir);b.textContent='¡Copiada!';}catch{const r=document.createRange();r.selectNodeContents($('code',q));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Copiala a mano';}setTimeout(()=>b.textContent='Copiar IP',2000);},'',q);
}
function aparteVivo(d,id){
  /* Battle Royale y TDM: tarjeta oculta hasta que el narrador mande d.br o d.tdm */
  const b=d[id];vivo[id+'Caja'].hidden=!b;if(!b)return;const n=b.jugadores||[],fresco=(!n.length&&/^(sin_jugadores|apagado)$/.test(d.modo))||Date.now()-new Date(d.generatedAt).getTime()<10*60*1000,on=fresco&&b.encendido,e=vivo[id+'Est'];
  e.textContent=!fresco?'Sin datos':on?'Encendido':'Apagado';e.className=!fresco?'':on?'bien':'mal';vivo[id+'Jug'].textContent=on?String(n.length):'—';
  vivo[id+'Mapa'].textContent=on?(n.length?b.mapaNombre||'—':'Sin jugadores ahora'):'—';quienes(id,on?n:[]);
}
function servidores(p){
  const s=bloque(p,'Servidores'),g=el('div','mb60-servers',undefined,s);
  tarjeta(g,{id:'ffa',nombre:'=MB= Todos contra Todos',rotulo:'Mapa actual',mapa:'Consultando…',foto:'assets/arte/mapa-ciudad-v1.webp',puerto:12203,datos:[['Jug','Jugadores','—'],['Modo','Modo','FFA'],['Est','Estado','…']]});
  tarjeta(g,{id:'tdm',nombre:'=MB= Duelo por Equipos',rotulo:'Mapa actual',mapa:'Consultando…',foto:'assets/arte/tdm-sabados-v2.webp',puerto:12205,datos:[['Jug','Jugadores','—'],['Modo','Modo','TDM'],['Est','Estado','…']]});vivo.tdmCaja=g.lastElementChild;vivo.tdmCaja.hidden=true;
  tarjeta(g,{id:'zom',nombre:'=MB= Zombis',rotulo:'Mapa actual',mapa:'Consultando…',foto:'assets/mapas/mohdm6.webp',puerto:12204,datos:[['Jug','Jugadores','—'],['Ron','Ronda','—'],['Est','Estado','…']]});
  tarjeta(g,{id:'br',nombre:'=MB= Battle Royale',rotulo:'Mapa actual',mapa:'Consultando…',foto:'assets/mapas/mohdm3.webp',puerto:12206,datos:[['Jug','Jugadores','—'],['Modo','Modo','1 vida'],['Est','Estado','…']]});vivo.brCaja=g.lastElementChild;vivo.brCaja.hidden=true;
  const v=el('p','mb60-nota','Abrí la consola del juego y escribí: connect y la IP.',s);v.id='mb60-nota';
  return s;
}
/* mb60Jugando: lo lee la ficha de cada servidor (mb-v60-servidores.js) */
window.mb60Jugando={};
function quienes(id,l){window.mb60Jugando[id]={est:vivo[id+'Est'].textContent,l};const p=vivo[id+'Quien'];p.hidden=!l.length;p.textContent=l.length?'Jugando: '+l.slice(0,6).join(', ')+(l.length>6?' y '+(l.length-6)+' más':''):'';}
function zombisVivo(d){
  const z=d.zombis,n=z?.jugadores||[],fresco=!!z&&((!n.length&&/^(sin_jugadores|apagado)$/.test(d.modo))||Date.now()-new Date(d.generatedAt).getTime()<10*60*1000),on=fresco&&z.encendido,e=vivo.zomEst;
  e.textContent=!fresco?'Sin datos':on?'Encendido':'Apagado';e.className=!fresco?'':on?'bien':'mal';
  vivo.zomJug.textContent=on?String(n.length):'—';vivo.zomRon.textContent=on&&n.length&&z.ronda?z.ronda+' de 10':'—';
  vivo.zomMapa.textContent=on?(n.length?z.mapaNombre||'—':'Sin jugadores ahora'):'—';
  if(on&&n.length&&/^dm\/mohdm[1-7]$/.test(z.mapa))vivo.zomFoto.style.backgroundImage='url("assets/mapas/'+z.mapa.slice(3)+'.webp")';
  quienes('zom',on?n:[]);
}
function refrescar(){
  const d=window.liveUltimo;if(!d||!vivo.ffaMapa)return;
  zombisVivo(d);aparteVivo(d,'br');aparteVivo(d,'tdm');
  /* sin jugadores o apagado el narrador avisa una sola vez: ese aviso vale aunque sea viejo */
  const quieto=d.modo==='sin_jugadores',apagado=d.modo==='apagado',fresco=quieto||apagado||Date.now()-new Date(d.generatedAt).getTime()<10*60*1000,juega=fresco&&!quieto&&!apagado;
  const est=vivo.ffaEst;est.textContent=!fresco?'Sin datos':apagado?'Apagado':'Encendido';est.className=!fresco?'':apagado?'mal':'bien';
  vivo.ffaJug.textContent=juega?String((d.onlineNow||[]).length):quieto?'0':'—';
  quienes('ffa',juega?(d.onlineNow||[]).map(o=>o.name):[]);
  if(juega&&d.titulo)vivo.ffaModo.textContent=/TDM/i.test(d.titulo)?'TDM':/todos/i.test(d.titulo)?'FFA':d.titulo;
  const mapa=juega?(d[d.modo]?.mapa||d.currentMap):null;
  vivo.ffaMapa.textContent=mapa?mapa.replace(/^.*\//,'').replace(/_/g,' ').replace(/(^|\s)\S/g,c=>c.toUpperCase()):quieto?'Sin jugadores ahora':'—';
  if(mapa&&vivo.visto!==mapa){vivo.visto=mapa;const limpio=mapa.toLowerCase(),corto=limpio.replace(/^dm\//,'');const prueba=[corto.replace(/\//g,'-'),limpio.replace(/\//g,'-')];(function sig(){const n=prueba.shift();if(!n)return;const i=new Image();i.onload=()=>vivo.ffaFoto.style.backgroundImage='url("'+i.src+'")';i.onerror=sig;i.src='assets/mapas/'+n+'.webp';})();}
  const du=d.duelos&&Date.now()-new Date(d.generatedAt).getTime()<10*60*1000?d.duelos:null;window.mb60Jugando.due={est:du?'Encendido':'Apagado',l:(du?.conectados||[]).filter(o=>!o.esp).map(o=>o.name)};
}
function novedades(p){
  const s=bloque(p,'Novedades','Ver todas'),g=el('div','mb60-news',undefined,s),notas=$$('#mbNovedades .mb56-news-card');
  notas.forEach((n,i)=>{const a=el('article',i>2?'extra':'',undefined,g),im=el('img','',undefined,a);im.src=$('img',n)?.getAttribute('src')||'';im.alt='';im.loading='lazy';const t=el('div','',undefined,a);el('h3','',$('h3',n)?.textContent,t);const c=el('p','',undefined,t);c.innerHTML=$('.mb56-news-copy',n)?.innerHTML||'';});
  s.mas.setAttribute('aria-expanded','false');s.mas.onclick=()=>{const v=g.classList.toggle('todas');s.mas.textContent=v?'Ver menos':'Ver todas';s.mas.setAttribute('aria-expanded',String(v));};
}
function top5(p){
  const s=bloque(p,'Top 5 jugadores','Ver ranking','ranking'),l=el('ol','mb60-top',undefined,s);vivo.top=l;el('p','mb60-nota','Por victorias en partidas con rivales humanos.',s);
  return s;
}
async function llenarTop(){
  try{const d=await (await fetch('stats.json')).json();vivo.top.replaceChildren();
    (d.competitiveRanking?.players||[]).slice(0,5).forEach((j,i)=>{const li=el('li','',undefined,vivo.top);el('span','puesto',String(i+1),li);const f=el('img','',undefined,li);f.alt='';f.src='assets/avatar-m1.svg';f.dataset.mbPortraitPlayer=j.name;const n=el('span','player-link',j.name,li);n.dataset.player=j.name;n.tabIndex=0;n.setAttribute('role','button');n.onkeydown=e=>{if(e.key==='Enter')n.click();};const v=el('span','gana',nf(j.wins),li);el('small','',' victorias',v);});
    if(d.torneoPausado)document.body.classList.add('mb60-sin-torneo');limpiarGuia(!!d.torneoPausado);
  }catch(e){el('li','','No se pudo cargar el ranking. Probá recargar la página.',vivo.top);}
}
function comunidad(p){
  const s=bloque(p,'Comunidad');el('p','mb60-nota','Avisos, partidas y verificación de nick.',s);const g=el('div','mb60-com',undefined,s);
  enlace('WhatsApp',WSP,'',g);enlace('Facebook',FB,'',g);const v=$('.home-btn.verify');if(v)enlace('Verificar mi nick',v.href,'',g);
}
function inicio(){
  const p=$('#panel-inicio');if(!p||$('#mb60'))return;casa=el('div','mb60');casa.id='mb60';p.prepend(casa);
  portada();const g=el('div','mb60-grilla',undefined,casa),iz=el('div','mb60-col',undefined,g),de=el('div','mb60-col',undefined,g);
  servidores(iz);const v=el('div','mb60-vivo',undefined,iz);v.id='mb60-vivo';v.hidden=true;novedades(iz);top5(de);comunidad(de);
  llenarTop();
}
/* piezas que otros archivos crean despues: se acomodan cuando aparecen */
function mudar(){
  const re=$('#mb40-records'),ra=$('#panel-ranking');if(re&&ra&&re.parentElement!==ra)ra.append(re);
  const vi=$('#panel-inicio .mb8-log')?.closest('.mb8-card'),hv=$('#mb60-vivo');if(vi&&hv&&vi.parentElement!==hv)hv.append(vi);
  const du=$('#duelWrap');if(du&&hv&&du.parentElement!==hv)hv.append(du); /* 01/01/2027: el bloque En vivo queda guardado y oculto; los jugadores salen en cada servidor */
}
/* ---------- las demas pestañas ---------- */
const PEST={cortas:[]};
function ipSuelta(tab,titulo,puerto){const h=$('#panel-'+tab+'>.pv-heading');if(!h)return;const q=el('div','mb60-ip suelta');el('b','',titulo,q);el('code','',IP+':'+puerto,q);copiar(IP+':'+puerto,q);h.after(q);}
function plegar(titulo,...nodos){nodos=nodos.filter(Boolean);if(!nodos.length)return;const d=el('details','mb60-plega');el('summary','',titulo,d);nodos[0].before(d);d.append(...nodos);return d;}
/* muestra las primeras filas y un boton; buscar o filtrar muestra todo */
function cortar(caja,n,nombre){
  if(!caja||caja.dataset.mb60Corta)return;const filas=()=>caja.matches('.ach-grid')?caja.children.length:$$('tbody tr',caja).length;if(filas()<=n+3)return;
  caja.dataset.mb60Corta=n;const b=boton('',()=>poner(!caja.classList.contains('mb60-corta')),'mb60-vermas');caja.after(b);
  const poner=v=>{caja.classList.toggle('mb60-corta',v);b.textContent=v?'Ver '+nombre+' ('+filas()+')':'Ver menos';b.setAttribute('aria-expanded',String(!v));};poner(true);PEST.cortas.push({poner,panel:caja.closest('.panel')});
}
function pestanas(){
  ipSuelta('guia','Servidor principal',12203);ipSuelta('zombis','Servidor de Zombis',12204);ipSuelta('duelospriv','Servidor de Duelos',12202);ipSuelta('sabados','Servidor por equipos',12205);
  maestros();const z=$('#panel-zombis'),d=$('#panel-duelospriv');
  if(z)plegar('Cómo se juega y cómo se cuenta',$('.torneo-intro',z));
  if(d){plegar('Cómo es un duelo y qué se cuenta',$('.torneo-intro',d),$$(':scope>.torneo-day-card',d).find(x=>/Cómo es un duelo/.test(x.textContent.slice(0,40))));plegar('Mapa por mapa',$$(':scope>div',d).find(x=>/Mapa por mapa/.test(x.textContent.slice(0,40))));}
  for(const [t,re] of [['mapas',/Estadísticas por mapa/],['armas',/Ranking por arma\./],['ganadores',/Ganadores de Torneos\./]]){const x=$$('#panel-'+t+'>div').find(e=>re.test(e.textContent.slice(0,60))&&e.textContent.length<400);if(x)x.hidden=true;}
  $$('.panel .modal-section-title').forEach(t=>{const n=t.firstChild;if(n?.nodeType===3)n.textContent=n.textContent.replace(/^[^\p{L}\d¿¡]+/u,'');});
  document.addEventListener('input',e=>{const p=e.target.closest?.('.panel');if(e.target.value)PEST.cortas.forEach(c=>{if(c.panel===p)c.poner(false);});});
  document.addEventListener('click',e=>{const f=e.target.closest?.('.ach-legend,.mb58-box button');if(f)PEST.cortas.forEach(c=>{if(c.panel===f.closest('.panel'))c.poner(false);});},true);
}
function maestros(){ /* estaba en el Inicio viejo; el aviso de premios lo nombra */
  const t=$$('#panel-inicio .modal-section-title').find(x=>/Maestros de Nivel/.test(x.textContent)),l=$('#panel-logros-premios'),c=$('.prize-banner',l||document);if(!t||!c)return;
  const v=t.nextElementSibling;c.after(t);if(v)t.after(v);$$('*',c).concat(c).forEach(e=>e.childNodes.forEach(n=>{if(n.nodeType===3)n.textContent=n.textContent.replace(/ en Inicio para ver/,' acá abajo para ver');}));
}
function acomodar(){ /* otros archivos agregan piezas despues */
  $$('.panel>.mb60-sub').forEach(s=>{const h=$(':scope>.pv-heading',s.parentElement);if(h&&h.nextElementSibling!==s)h.after(s);});
  const r=$('#mb58-weapons'),a=$('#panel-armas');if(r&&a&&r!==a.lastElementChild)a.append(r);
  const f=$('#mb58-faq'),ps=$('#panel-guia .pv-steps');if(f&&ps&&ps.nextElementSibling!==f){ps.after(f);const p2=$$('p',ps)[1];if(p2)p2.textContent='Abrí la consola del juego y escribí connect y la IP de arriba.';}
  const t=$('#panel-torneo');if(t&&document.body.classList.contains('mb60-sin-torneo')){const c=$$(':scope>.torneo-day-card',t).find(x=>/en pausa/.test(x.textContent)),h=$(':scope>.pv-heading',t);const s=$(':scope>.mb60-sub',t)||h;if(c&&s&&s.nextElementSibling!==c)s.after(c);}
  cortar($('#mb45-competitive-table'),20,'todo el ranking');cortar($('#panel-zombis .table-scroll'),15,'todos');cortar($('#panel-sabados>.table-scroll'),15,'todos');cortar($$('#panel-armas>.table-scroll').pop(),15,'todos');cortar($('#catalogGrid'),24,'todos los logros');
}
/* Jugar: fuera lo que ya esta en Ranking y, con el torneo en pausa, lo del torneo */
function limpiarGuia(pausa){
  const g=$('#panel-guia');if(!g)return;const t=$('.pv-heading h2',g);if(t)t.textContent='Cómo jugar';
  setTimeout(()=>{$$('.pv-accordion,details,section',g).forEach(x=>{const n=($('summary,h3',x)?.textContent||'').trim();if(/^Cómo se cuentan las victorias/i.test(n)||(pausa&&/torneo/i.test(n)&&n.length<60))x.hidden=true;});
  if(pausa)$$('button',g).forEach(b=>{if(/clasifico|premio/i.test(b.textContent))b.hidden=true;});},900);
}
function init(){menu();inicio();pestanas();mudar();acomodar();refrescar();let n=0;const t=setInterval(()=>{mudar();acomodar();refrescar();if(++n>20){clearInterval(t);setInterval(refrescar,3000);}},400);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
