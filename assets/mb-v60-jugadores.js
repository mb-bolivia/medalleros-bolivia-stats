/* =MB= V60 (31/12/2026): carta para compartir, comparar dos jugadores, jugador de la semana,
   Salon de la Fama y "Te falta poco". Lee stats.json (campeonesMes lo arma campeones-mes.js). */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,cls,text,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;if(parent)parent.append(e);return e;};
const nf=(n,d)=>Number(n||0).toLocaleString('es-BO',d?{minimumFractionDigits:d,maximumFractionDigits:d}:undefined);
const boton=(txt,fn,p,cls)=>{const b=el('button','mb60-btn '+(cls||''),txt,p);b.type='button';b.onclick=fn;return b;};
const retrato=(n,p,cls)=>{const i=el('img',cls,undefined,p);i.alt='';i.src='assets/avatar-m1.svg';i.dataset.mbPortraitPlayer=n;return i;};
const perfil=(n,p)=>{const b=el('button','player-link mb60-nombre',n,p);b.type='button';b.dataset.player=n;return b;};
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const dia=f=>{const [,m,d]=f.split('-');return Number(d)+' de '+MES[m-1];};
const mesLindo=m=>MES[Number(m.slice(5))-1]+' '+m.slice(0,4);
let D,J=new Map(),V=new Map(),G=new Map();

/* ---------- carta para compartir ---------- */
/* la foto la pone mb-v14-verified.js: se espera a que cambie el dibujo generico */
async function foto(n){const i=retrato(n,document.body,'mb60-oculta');let src='';for(let k=0;k<25;k++){await new Promise(r=>setTimeout(r,60));src=i.src;if(!/avatar-m1/.test(src))break;}i.remove();const im=new Image();im.src=src;await im.decode();return im;}
const cargar=async src=>{const im=new Image();im.src=src;await im.decode();return im;};
async function dibujar(n){
  const p=J.get(n),v=V.get(n),g=G.get(n),W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='#08090b';x.fillRect(0,0,W,H);
  let im=null,propia=false;try{im=await foto(n);propia=/verificado-|perfil-/.test(im.src);}catch{}
  const alto=900;
  if(!propia){im=null;const f=x.createRadialGradient(W/2,430,60,W/2,430,460);f.addColorStop(0,'#3a2f17');f.addColorStop(1,'#08090b');x.fillStyle=f;x.fillRect(0,0,W,900);try{x.drawImage(await cargar('assets/rangos-eb/'+g.id+'.svg'),W/2-140,130,280,590);}catch{}}
  if(im){const w=675,s=Math.max(w/(im.naturalWidth||w),alto/(im.naturalHeight||alto)),sw=w/s,sh=alto/s;
    x.save();x.globalAlpha=.35;x.filter='blur(30px)';x.drawImage(im,-60,-60,W+120,W+300);x.restore();
    const f=x.createLinearGradient(0,500,0,1000);f.addColorStop(0,'#08090b00');f.addColorStop(1,'#08090b');x.fillStyle=f;x.fillRect(0,500,W,H-500);
    x.drawImage(im,((im.naturalWidth||w)-sw)/2,((im.naturalHeight||alto)-sh)/2,sw,sh,(W-w)/2,40,w,alto);}
  x.textAlign='center';const texto=(t,y,max,tam,col,peso=800)=>{do{x.font=peso+' '+tam+'px "Segoe UI",Arial,sans-serif';tam-=2;}while(x.measureText(t).width>max&&tam>18);x.fillStyle=col;x.fillText(t,W/2,y);};
  if(!propia){texto(n,875,960,92,'#efe9db',900);}
  if(g){x.font='750 38px "Segoe UI",Arial,sans-serif';const w=x.measureText(g.name).width;let ins=null;try{ins=await cargar('assets/rangos-eb/'+g.id+'.svg');}catch{}
    const total=w+(ins?48:0),x0=(W-total)/2;if(ins)x.drawImage(ins,x0,948,30,63);x.textAlign='left';x.fillStyle='#efe9db';x.fillText(g.name,x0+(ins?48:0),993);x.textAlign='center';}
  const datos=[['Puesto',v?.rank?'#'+v.rank:'—'],['Victorias',nf(v?.wins)],['K/D',nf(p.kd,2)],['Mejor racha',nf(p.bestStreak)]],a=240,ini=(W-a*4)/2;
  x.strokeStyle='#5b4b27';x.lineWidth=2;x.beginPath();x.moveTo(ini,1040);x.lineTo(W-ini,1040);x.moveTo(ini,1226);x.lineTo(W-ini,1226);x.stroke();
  datos.forEach(([t,val],k)=>{const cx=ini+a*k+a/2;x.fillStyle='#e7bc64';x.font='900 70px "Segoe UI",Arial,sans-serif';x.fillText(val,cx,1134);x.fillStyle='#b9bcbd';x.font='500 28px "Segoe UI",Arial,sans-serif';x.fillText(t,cx,1186);});
  texto('Medalleros Bolivia Revival · tinyurl.com/mb-stats',1290,980,30,'#efe9db',650);
  x.strokeStyle='#8a7138';x.lineWidth=4;x.strokeRect(14,14,W-28,H-28);return c;
}
function dialogo(titulo){const d=el('dialog','mb60-dialogo',undefined,document.body);el('h2','',titulo,d);d.addEventListener('close',()=>d.remove());d.addEventListener('click',e=>{if(e.target===d)d.close();});return d;}
async function carta(n){
  const d=dialogo('Carta de '+n),espera=el('p','mb60-nota','Armando la carta…',d);d.showModal();
  try{const c=await dibujar(n),im=el('img','mb60-carta',undefined,d);im.alt='Carta de '+n+' con su puesto, victorias, K/D y mejor racha';im.src=c.toDataURL('image/jpeg',.9);espera.remove();
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.92)),nombre='mb-'+(n.replace(/[^\w-]+/g,'')||'jugador')+'.jpg',a=el('div','mb60-acciones',undefined,d);
    const file=new File([blob],nombre,{type:'image/jpeg'});
    if(navigator.canShare?.({files:[file]}))boton('Compartir',async()=>{try{await navigator.share({files:[file]});}catch{}},a,'fuerte');
    boton('Descargar',()=>{const l=el('a');l.href=URL.createObjectURL(blob);l.download=nombre;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5000);},a,a.children.length?'':'fuerte');boton('Cerrar',()=>d.close(),a);
  }catch(e){console.error(e);espera.textContent='No se pudo armar la carta. Cerrá y probá de nuevo.';boton('Cerrar',()=>d.close(),d);}
}

/* ---------- foto completa: tocar cualquier foto de jugador ---------- */
const ES_FOTO=/\/(verificado-\d|perfil-\d|verificados-personalizados\/)/;
function fotoGrande(e){
  const t=e.target,im=t.matches?.('img')?t:t.closest?.('.mb8-profile-portrait,.mb8-face');if(!im||im.closest('.mb60-dialogo'))return;
  const src=im.matches('img')?im.currentSrc||im.src:(getComputedStyle(im).backgroundImage.match(/url\("?(.*?)"?\)/)||[])[1]||'';if(!ES_FOTO.test(src))return;
  e.preventDefault();e.stopPropagation();
  const n=im.dataset.mbPortraitPlayer||im.closest('[data-player]')?.dataset.player||'',enPerfil=!!im.closest('.profile-header');
  const d=dialogo('');d.classList.add('mb60-foto-grande');$('h2',d).remove();d.setAttribute('aria-label','Foto de '+(n||'jugador'));
  const g=el('img','',undefined,d);g.alt='Foto de '+(n||'jugador');g.src=src;g.onclick=()=>d.close();const a=el('div','mb60-acciones',undefined,d);
  if(n&&J?.has(n)&&!enPerfil)boton('Ver perfil',()=>{d.close();const l=el('span','player-link',undefined,document.body);l.dataset.player=n;l.click();l.remove();},a,'fuerte');
  boton('Cerrar',()=>d.close(),a);d.showModal();
}
document.addEventListener('click',fotoGrande,true);

/* ---------- comparar ---------- */
let cmp;
function comparador(){
  const panel=$('#panel-duelos'),cab=$('#panel-duelos>.pv-heading');if(!panel||!cab)return;
  $('h2',cab).textContent='Comparar jugadores';const t=$('p',cab);if(t)t.textContent='Elegí dos jugadores y mirá quién gana en cada dato.';
  const resto=[...panel.children].filter(e=>!e.matches('.pv-heading,.mb60-sub'));
  cmp=el('section','mb60-cmp');(($(':scope>.mb60-sub',panel))||cab).after(cmp);
  const el1=el('div','mb60-cmp-elige',undefined,cmp),nombres=[...V.keys()].filter(n=>J.has(n));
  const sel=(txt,ini)=>{const l=el('label','',txt,el1),s=el('select','',undefined,l);nombres.forEach(n=>{const o=el('option','',n,s);o.value=n;});s.value=ini;s.onchange=pintar;return s;};
  cmp.a=sel('Jugador 1',nombres[0]);cmp.b=sel('Jugador 2',nombres[1]);cmp.res=el('div','',undefined,cmp);
  /* lo de antes (por mapa y por dia) queda plegado y baja sus datos recien al abrirlo */
  const d=el('details','mb60-plega');el('summary','','Quién mató más, por mapa o por día',d);const caja=el('div','mb60-plega-in',undefined,d);caja.append(...resto);cmp.after(d);
  const viejo=$('#duelPlayerA')?.closest('.toolbar');if(viejo)viejo.hidden=true;const intro=resto.find(e=>/cara a cara/i.test(e.textContent)&&!e.id&&!e.matches('.toolbar'));if(intro)intro.hidden=true;
  d.addEventListener('toggle',async()=>{if(!d.open||d.listo)return;d.listo=true;const av=el('p','mb60-nota','Cargando el detalle…');caja.prepend(av);
    try{const r=await fetch('detalle-duelos.json');if(!r.ok)throw Error(r.status);const det=await r.json();for(const p of PLAYERS)if(det[p.name])Object.assign(p,det[p.name]);av.remove();viejos();}catch(e){d.listo=false;av.textContent='No se pudo cargar el detalle. Cerrá y volvé a abrir esta parte.';console.warn(e);}});
  pintar();
}
function viejos(){for(const [id,s] of [['duelPlayerA',cmp.a],['duelPlayerB',cmp.b]]){const o=$('#'+id);if(o){o.value=s.value;o.dispatchEvent(new Event('change',{bubbles:true}));}}}
function pintar(){
  const a=cmp.a.value,b=cmp.b.value,r=cmp.res;r.replaceChildren();if(a===b){el('p','mb60-nota','Elegí dos jugadores distintos.',r);return;}
  const A=J.get(a),B=J.get(b),va=V.get(a),vb=V.get(b),ga=G.get(a),gb=G.get(b);
  const c=el('div','mb60-cmp-caras',undefined,r);
  for(const [n,v] of [[a,va],[b,vb]]){const x=el('div','',undefined,c);retrato(n,x);perfil(n,x);el('small','','Puesto '+(v?.rank||'—'),x);}
  c.children[0].after(el('b','mb60-vs','VS'));
  const mata=(p,n)=>(p.victimsList||[]).find(v=>v.name===n)?.kills||0,ka=mata(A,b),kb=mata(B,a),tot=ka+kb;
  const h=el('div','mb60-cmp-duelo',undefined,r);el('h3','',tot?(ka===kb?'Entre ellos van empatados':(ka>kb?a:b)+' gana el cara a cara'):'Todavía no se enfrentaron',h);
  if(tot){const l=el('div','mb60-cmp-cuenta',undefined,h);el('b','',nf(ka),l);const bar=el('div','mb60-cmp-barra',undefined,l);el('i','',undefined,bar).style.width=(100*ka/tot)+'%';el('b','',nf(kb),l);el('p','mb60-nota','Veces que cada uno mató al otro.',h);}
  const t=el('table','mb60-cmp-tabla',undefined,r),cap=el('caption','','Comparación de '+a+' y '+b,t);cap.className='mb60-solo-lector';const tb=el('tbody','',undefined,t);
  const filas=[['Victorias',va?.wins,vb?.wins],['Kills a humanos',A.kills,B.kills],['K/D',A.kd,B.kd,2],['Headshots',A.headshots,B.headshots],['Mejor racha',A.bestStreak,B.bestStreak],['Grado',ga?.index,gb?.index,0,ga?.name,gb?.name],['Logros',A.achievementsUnlocked,B.achievementsUnlocked],['Tiempo jugado',A.playtimeMs,B.playtimeMs,0,A.playtimeFormatted,B.playtimeFormatted]];
  for(const [n,x,y,d,tx,ty] of filas){const f=el('tr','',undefined,tb);el('td',Number(x||0)>Number(y||0)?'gana':'',tx||nf(x,d),f);el('th','',n,f).scope='row';el('td',Number(y||0)>Number(x||0)?'gana':'',ty||nf(y,d),f);}
  if($('#panel-duelos .mb60-plega')?.listo)viejos();
}
function comparar(n){$('#playerModal')?.classList.remove('active');const o=[...V.keys()].find(x=>x!==n&&J.has(x));cmp.a.value=n;if(cmp.b.value===n)cmp.b.value=o;pintar();$('.tab-btn[data-tab="duelos"]')?.click();scrollTo({top:0});cmp.b.focus();}

/* ---------- perfil: acciones y "Te falta poco" ---------- */
function enPerfil(){
  const h=$('#playerModal.active .profile-header[data-mb32-name]');if(!h||h.dataset.mb60)return;const n=h.dataset.mb32Name,p=J.get(n);if(!p)return;h.dataset.mb60='1';
  const c=el('div','mb60-perfil'),a=el('div','mb60-acciones',undefined,c);boton('Carta para compartir',()=>carta(n),a,'fuerte');if(cmp)boton('Comparar',()=>comparar(n),a);
  const g=G.get(n),cerca=(p.achievements||[]).filter(x=>!x.unlocked&&x.target>0&&x.current>0&&x.current<x.target).sort((x,y)=>y.current/y.target-x.current/x.target).slice(0,g?.next?2:3);
  if(g?.next||cerca.length){const s=el('section','mb60-falta',undefined,c);el('h3','','Te falta poco',s);const l=el('div','mb60-falta-lista',undefined,s);
    const item=(tag,t,sub,pct,parent)=>{const i=el(tag,'mb60-falta-item',undefined,parent);el('b','',t,i);el('span','',sub,i);const b=el('div','mb60-barra',undefined,i);el('i','',undefined,b).style.width=Math.min(100,pct)+'%';return i;};
    if(g?.next){const f=D.militaryRanks.formula,q=g.next.pointsRemaining,w=g.next.winsRemaining,m=[];if(q>0)m.push(nf(q)+(q===1?' punto':' puntos'));if(w>0)m.push(nf(w)+(w===1?' victoria':' victorias'));
      item('div','Próximo grado: '+g.next.name,'Faltan '+m.join(' y ')+'. Cada kill a un humano suma '+f.humanKill+' y cada victoria '+f.competitiveWin+'.',g.progress,l);}
    for(const x of cerca){const i=item('button',x.name,x.desc+'. Vas '+nf(x.current)+' de '+nf(x.target)+(x.unit?' '+x.unit:'')+'.',100*x.current/x.target,l);i.type='button';i.classList.add('closest-ach-item');Object.assign(i.dataset,{tier:x.tier,icon:x.icon,name:x.name,desc:x.desc});el('span','ach-progress-label',nf(x.current)+' / '+nf(x.target),i).hidden=true;}}
  h.after(c);
  const vieja=$('#playerModal .closest-ach-card');if(vieja){vieja.hidden=true;const t=vieja.previousElementSibling;if(t?.matches('.modal-section-title'))t.hidden=true;}
}

/* ---------- jugador de la semana ---------- */
function semana(){
  const w=(D.weeklyRanking||[]).find(x=>x.weeklyWins>0&&J.has(x.name)),col=$$('#mb60 .mb60-col')[1];if(!w||!col)return;
  const s=el('section','mb60-caja mb60-semana');col.prepend(s);const h=el('header','mb60-hd',undefined,s);el('h2','','Jugador de la semana',h);
  retrato(w.name,s);perfil(w.name,s);
  el('p','mb60-semana-dato',nf(w.weeklyWins)+(w.weeklyWins===1?' victoria':' victorias')+(w.complete&&w.weeklyKills?' · '+nf(w.weeklyKills)+' kills':''),s);
  el('p','mb60-nota','Más victorias del '+dia(D.mejoras.from)+' al '+dia(D.mejoras.to)+'.',s);
}

/* ---------- cazadores de chapas (31/12/2026): aparece cuando alguien ya junto alguna ---------- */
function chapas(){
  const t=[...J.values()].map(p=>({n:p.name,c:p.announcer?.chapa||0,v:p.announcer?.venganza||0})).filter(x=>x.c>0).sort((x,y)=>y.c-x.c||y.v-x.v).slice(0,5),col=$$('#mb60 .mb60-col')[1];if(!t.length||!col)return;
  const s=el('section','mb60-caja mb60-chapas',undefined,col),h=el('header','mb60-hd',undefined,s);el('h2','','Cazadores de chapas',h);
  const l=el('ol','mb60-chapas-lista',undefined,s);for(const x of t){const i=el('li','',undefined,l);perfil(x.n,i);el('b','',nf(x.c)+(x.c===1?' chapa':' chapas'),i);}
  el('p','mb60-nota','Mata de un culatazo y recoge la chapa que se le cae al rival.',s);
}

/* ---------- salon de la fama ---------- */
function salon(){
  const p=$('#panel-ganadores'),cab=$('#panel-ganadores>.pv-heading');if(!p||!cab||$('.mb60-salon'))return;$('h2',cab).textContent='Salón de la Fama';const t=$('p',cab);if(t)t.textContent='Los campeones de cada mes y de cada torneo.';
  const s=el('section','mb60-salon');(($(':scope>.mb60-sub',p))||cab).after(s);const C=D.campeonesMes;
  if(C?.meses?.length){el('h3','mb60-tit','Campeones del mes',s);const g=el('div','mb60-meses',undefined,s);
    for(const m of C.meses){const c=el('article',(m.enCurso?'curso':'')+(m.campeones.length>1?' varios':''),undefined,g);el('small','',mesLindo(m.mes)+(m.enCurso?' · en curso':''),c);const f=el('div','mb60-fotos',undefined,c);m.campeones.forEach(n=>retrato(n,f));m.campeones.forEach(n=>perfil(n,c));el('span','',nf(m.victorias)+' victorias'+(m.campeones.length>1?' cada uno':'')+(m.enCurso?' hasta ahora':''),c);}
    el('p','mb60-nota','Gana quien suma más victorias en el mes, con la misma regla del ranking. Hay registros desde el '+dia(C.desde)+' de '+C.desde.slice(0,4)+'.',s);}
  const T=new Map(),sumar=(n,k)=>{const x=T.get(n)||{torneo:0,mes:0};x[k]++;T.set(n,x);};(D.torneoGanadores||[]).forEach(g=>sumar(g.ganador,'torneo'));(C?.meses||[]).filter(m=>!m.enCurso).forEach(m=>m.campeones.forEach(n=>sumar(n,'mes')));
  if(T.size){el('h3','mb60-tit','Títulos ganados',s);const l=el('ol','mb60-titulos',undefined,s);
    [...T].sort((a,b)=>b[1].torneo+b[1].mes-a[1].torneo-a[1].mes||b[1].torneo-a[1].torneo).forEach(([n,x])=>{const i=el('li','',undefined,l);retrato(n,i);J.has(n)?perfil(n,i):el('b','',n,i);const q=[];if(x.torneo)q.push(x.torneo+(x.torneo===1?' torneo':' torneos'));if(x.mes)q.push(x.mes+(x.mes===1?' mes':' meses'));el('span','',q.join(' · '),i);el('strong','',String(x.torneo+x.mes),i);});}
  el('h3','mb60-tit','Campeones de torneo',s);
}

/* ---------- ranking por año (lo arma ranking-anual.js) ---------- */
function anual(){
  const p=$('#panel-anual'),A=(D.rankingAnual||[]).filter(a=>a.top.length||a.enCurso);if(!p||$('.mb60-anual'))return;const s=el('section','mb60-anual',undefined,p);
  if(!A.length){el('p','mb60-nota','Todavía no hay datos.',s);return;}
  const b=el('div','mb60-anios',undefined,s);b.setAttribute('role','group');b.setAttribute('aria-label','Año');const r=el('div','',undefined,s);
  const dato=j=>nf(j.wins)+(j.wins===1?' victoria':' victorias')+' · '+nf(j.kills)+' kills',nombre=(j,c)=>{const b=J.has(j.name)?perfil(j.name,c):el('b','player-link mb60-nombre',j.name,c);if(!j.grado)return;/* grado con el que termino ese año: se marca para que mb-v52 no ponga el de ahora */b.dataset.mb52=j.grado.id;b.textContent='';const i=el('img','mb52-mini',undefined,b);i.alt='';i.width=20;i.height=40;i.src='assets/rangos-eb/'+j.grado.id+'.svg';const t=el('span','mb52-info',undefined,b);el('span','',j.name,t);el('small','mb52-grade-label',j.grado.name,t);};
  const ver=a=>{$$('button',b).forEach(x=>{const on=x.textContent===a.anio;x.classList.toggle('fuerte',on);x.setAttribute('aria-pressed',String(on));});r.replaceChildren();
    el('h3','mb60-tit','Top 10 de '+a.anio+(a.enCurso?' · en curso':''),r);if(!a.enCurso){const v=el('p','mb60-copia',undefined,r);el('b','','Copia guardada de '+a.anio+'. ',v);v.append('Así terminó el año: puestos, victorias, kills y grados son los de ese momento y ya no cambian.'+(a.anio==='2026'?' En 2027 todos empezaron de cero.':''));}if(!a.top.length){el('p','mb60-nota','Todavía no hay victorias este año.',r);return;}
    const g=el('div','mb60-meses mb60-podio',undefined,r);a.top.slice(0,3).forEach((j,i)=>{const c=el('article',i?'':'varios',undefined,g);el('small','',(i+1)+'.º puesto',c);retrato(j.name,el('div','mb60-fotos',undefined,c));nombre(j,c);el('span','',dato(j),c);});
    if(a.top.length>3){const l=el('ol','mb60-titulos',undefined,r);l.start=4;a.top.slice(3).forEach((j,i)=>{const x=el('li','',undefined,l);el('strong','',String(i+4),x);retrato(j.name,x);nombre(j,x);el('span','',dato(j),x);});}
    el('p','mb60-nota','Ordenado por victorias en partidas con rivales humanos; si hay empate, por kills a humanos.'+(a.desde.slice(5)!=='01-01'?' En '+a.anio+' las victorias se cuentan desde el '+dia(a.desde)+'.':''),r);};
  A.forEach(a=>boton(a.anio,()=>ver(a),b));ver(A.find(a=>a.top.length)||A[0]);
}

async function init(){
  try{const r=await fetch('stats.json');if(!r.ok)throw Error('HTTP '+r.status);D=await r.json();}catch(e){console.warn('Jugadores V60: sin datos',e);return;}
  J=new Map(D.players.map(p=>[p.name,p]));V=new Map((D.competitiveRanking?.players||[]).map(p=>[p.name,p]));G=new Map((D.militaryRanks?.players||[]).map(p=>[p.player,p]));
  for(const f of [semana,chapas,salon,anual,comparador])try{f();}catch(e){console.error('Jugadores V60:',f.name,e);}
  const m=$('#playerModal');if(m){let q=false;new MutationObserver(()=>{if(!q){q=true;requestAnimationFrame(()=>{q=false;enPerfil();});}}).observe(m,{childList:true,subtree:true,attributes:true,attributeFilter:['class','data-mb32-name']});enPerfil();}
}
/* espera a que el rediseño ponga los encabezados de cada pestaña */
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init));else setTimeout(init);
})();
