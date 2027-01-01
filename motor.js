/* Motor de capítulos. Cada capítulo define window.M (ver capitulos/*.js) y carga banco.js, capitulos.js y este archivo.
   Pasos: 0 portada, 1 repaso según su perfil, 2 explicación A, 3 retos A, 4 explicación B, 5 retos B, 6 preguntas de examen, 7 sin ayudas, 8 opinión, 9 informe. */
{
const M=window.M,KEY='mision-cap'+M.n+'-v1',LAST=9,{C,B}=BK;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Orden fijo pero barajado: en los datos la primera opción siempre es la correcta. */
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const ord=q=>q.a.map((_,j)=>j).sort((x,y)=>hash(q.q+q.a[x]+x)-hash(q.q+q.a[y]+y));
const isN=q=>!Array.isArray(q.a);
const num=v=>parseFloat(String(v).trim().replace(/^-?\d{1,3}([.,]\d{3})+$/,x=>x.replace(/[.,]/g,'')).replace(',','.').replace('−','-').replace(/[^0-9.-]/g,''));
const same=(v,a)=>Number.isFinite(v)&&Math.abs(v-a)<1e-6;
const face=m=>{const e={calm:'<path d="M40 66q8-8 16 0M74 66q8-8 16 0" fill="none"/>',cry:'<circle cx="48" cy="64" r="6" fill="#2c0a1c"/><circle cx="82" cy="64" r="6" fill="#2c0a1c"/><path d="M46 74q-9 15 0 20q9-5 0-20M84 74q-9 15 0 20q9-5 0-20" fill="#7fd4ff" stroke="none"/>',shock:'<circle cx="48" cy="64" r="10" fill="#fff"/><circle cx="82" cy="64" r="10" fill="#fff"/><circle cx="48" cy="64" r="3" fill="#2c0a1c"/><circle cx="82" cy="64" r="3" fill="#2c0a1c"/>'}[m],
  b={calm:'<path d="M54 86q14 10 26-4" fill="none"/>',cry:'<path d="M53 92q12-13 24 0" fill="none"/>',shock:'<ellipse cx="65" cy="91" rx="7" ry="9" fill="#2c0a1c"/>'}[m];
  return `<svg viewBox="0 0 130 140" aria-hidden="true" stroke="#2c0a1c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 104q-14 8-14 24M108 104q14 8 14 24M48 120v16M82 120v16" fill="none"/><rect x="18" y="34" width="94" height="88" rx="44" fill="#a3205a"/><path d="M30 60q4-14 18-18" fill="none" stroke="#e98ab0"/><path d="M40 36l-6-26 17 12 14-18 14 18 17-12-6 26z" fill="#fff"/>${e}${b}</svg>`};
const meme=m=>`<div class="meme"><div><p>${m[0]}</p><p>${m[1]}</p></div>${face(m[2])}</div>`;
const chat=l=>`<div class="chat">${l.map(([w,t])=>w?`<p class="${w==='Nico'?'n':''}"><b>${w}</b>${t}</p>`:`<p class="sys">${t}</p>`).join('')}</div>`;
const scene=k=>{const s=M.scenes[k];return `<figure class="scene" data-k="${k}" data-st="0"><svg viewBox="0 0 340 204" aria-hidden="true">${s.v}</svg><figcaption aria-live="polite">${s.c[0]}</figcaption><button class="quiet" data-a="step">Siguiente paso</button></figure>`};
const learn=(e,seen)=>`<section class="learn"><h2>${e.h}</h2>${e.scene?scene(e.scene):''}<ul>${e.l.map(t=>`<li>${t}</li>`).join('')}</ul><div><button class="go" data-a="learned">${seen?'Volver al reto':'Ya lo entendí, vamos al reto'}</button></div></section>`;
const LES={2:M.A,4:M.B,6:M.C},TK={3:M.TA,5:M.TB};

const tk=()=>({i:0,tries:0,wrong:[],val:'',done:0,sol:0,res:[],x:''});
const fresh=()=>({s:0,w:{q:[],i:0,tried:[],val:'',pts:0,first:0,res:[]},k:{3:tk(),5:tk()},l:{},oi:0,o:M.open.map(()=>({v:null,n:null,t:'',st:0,k:[],fix:'',fixed:0,hint:0})),f:{i:0,pick:null,val:'',ok:0,miss:[]},r:{fun:'',hard:'',more:'',txt:''},t0:0,t1:0});
let S,ac;
/* Repaso: dos temas que necesita y uno que ya domina, mezclados. Las preguntas salen del banco y no repiten. */
const warmUp=()=>{const P=BK.load(),ks=BK.open(P).filter(k=>C[k][2]!==M.n),sc=k=>{const e=P.c[k];return (e?(3-e.lv)*2+e.due*4+(e.no>e.ok?1.5:0):M.review.includes(k)?3:1)+Math.random()};
  const by=[...ks].sort((a,b)=>sc(b)-sc(a)),good=ks.filter(k=>P.c[k]?.ok>0&&!P.c[k].due).sort((a,b)=>P.c[b].lv-P.c[a].lv),g=good[Math.floor(Math.random()*Math.min(3,good.length))];
  const two=by.filter(k=>k!==g).slice(0,g?2:3),all=g?[two[0],g,two[1]]:two;const r=all.map(k=>BK.pick(P,k));BK.store(P);return r};
const WQ=i=>{const b=B[S.w.q[i]];return {c:b[0],q:b[2],a:b[3],w:b[4]}};
/* Dificultad: si va muy bien entra un reto dorado; si se le complica, uno más amable para cerrar ganando. */
const list=k=>{const T=TK[k],x=S.k[k].x;return x==='up'?[...T.t,...T.up]:x==='down'?[...T.t,...T.down]:T.t};
const marks=o=>o.k.filter(Boolean).length;
const tpts=()=>[3,5].reduce((a,k)=>a+S.k[k].res.reduce((x,y)=>x+y,0),0);
const pts=()=>S.w.pts+tpts()+(S.bonus||0)+S.f.ok*20+S.o.reduce((a,o,i)=>a+(o.st>1?marks(o)*10+(o.fixed||marks(o)===M.open[i].m?20:0):0),0);
const det=()=>{if(S.s<8)return '';const d=S.w.res.map(([c,v])=>c+':'+v).concat(M.final.map((q,i)=>q.c+':'+(S.f.miss.includes(i)?0:1)));
  for(const k of [3,5])list(k).forEach((t,j)=>{if(t.c&&S.k[k].res[j]<10)d.push(t.c+':0')});return '&d='+d.slice(0,28).join(',')};
const ping=k=>{if(location.hostname==='localhost'||location.protocol==='file:')return;try{new Image().src='https://automation.quan-tek.com/webhook/juli-paso-BhDt2yUpUwow?m='+M.n+'&k='+k+'&p='+pts()+'&s='+S.f.ok+'&t='+(S.t0?Math.min(180,Math.max(1,Math.round((Date.now()-S.t0)/60000))):0)+det()+'&r='+Date.now()}catch{}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const hit=ok=>{if(ok){S.streak=(S.streak||0)+1;S.best=Math.max(S.best||0,S.streak);if(S.streak>=3)S.bonus=(S.bonus||0)+5}else S.streak=0};
/* Al terminar, lo que aprendió entra al perfil de la terraza una sola vez. */
const close=()=>{const P=BK.load(),n=String(M.n);BK.day(P,BK.today());if(!P.h.includes(n)){P.h.push(n);P.xp+=60}
  if(!P.seed[n]){P.seed[n]=1;S.w.res.forEach(([c,v],i)=>BK.note(P,c,!!v,S.w.q[i]));M.final.forEach((q,i)=>BK.note(P,q.c,!S.f.miss.includes(i)))}BK.store(P)};
const app=document.getElementById('app');
const cheer=n=>{const b=app.querySelector('.pts')?.getBoundingClientRect();if(!b)return;
  const e=document.createElement('div');e.className='pop';e.textContent='+'+n;e.style.top=b.bottom+6+'px';e.style.right='12px';document.body.append(e);setTimeout(()=>e.remove(),1200);
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)for(let i=0;i<16;i++){const c=document.createElement('i');c.className='conf';c.style.background=['#ffd34f','#fff','#ff8fb6','#6fe0cc'][i%4];c.style.setProperty('--x',(Math.random()*300-150|0)+'px');c.style.setProperty('--y',(Math.random()*220+40|0)+'px');c.style.setProperty('--r',(Math.random()*720|0)+'deg');document.body.append(c);setTimeout(()=>c.remove(),1100)}
  if(!S.mute)try{ac??=new AudioContext();[660,880,(S.streak||0)>=3?1175:0].filter(Boolean).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.17)})}catch{}};
const words=t=>(t.trim().match(/\S+/g)||[]).length;
const NAMES=['','Calentar',M.A.n,M.TA.h,M.B.n,M.TB.h,'El examen','Sin mirar','Tu opinión','Informe'];
const garland=n=>`<svg viewBox="0 0 60 52" aria-hidden="true"><path d="M2 14q28 22 56 0" fill="none" stroke="#ffdbe7" stroke-width="2"/>${[0,1,2,3,4].map(i=>`<circle cx="${8+i*11}" cy="${[21,27,29,27,21][i]+5}" r="5" fill="${i<n?'#ffd34f':'#6b2b4b'}"/>`).join('')}</svg>`;
const top=()=>`<header>${garland(Math.ceil(S.s*5/LAST))}<div><b>${NAMES[S.s]}</b><span>Paso ${S.s} de ${LAST}</span></div><div class="pts" aria-live="polite">${pts()} puntos${(S.streak||0)>=2?`<span style="display:block">Racha de ${S.streak}${S.streak>=3?', +5':''}</span>`:''}</div><button class="snd" data-a="mute" aria-pressed="${!S.mute}" aria-label="Sonido">♪</button></header>`;
const home=()=>`<section class="hero"><div><h1>${M.t}</h1><p>${M.intro}</p><button class="go" data-a="next">${M.btn}</button><small>Capítulo ${M.n}, unos 25 minutos con explicaciones. Se guarda sola en este dispositivo. Tu papá recibe un aviso de tu avance. <a href="../" style="color:inherit">Volver a la terraza</a></small></div>${M.art}</section>`;
/* Respuesta: opciones o casilla de número. act = acción de opciones, chk = acción de comprobar. */
const ask=(q,st,act,chk)=>isN(q)?(st.done?'':`<div class="row"><input id="num" inputmode="text" autocomplete="off" aria-label="Tu respuesta" data-n value="${esc(st.val)}">${q.u?`<b>${q.u}</b>`:''}<button class="go" data-a="${chk}" ${st.val.trim()?'':'disabled'}>Comprobar</button></div>`)
  :`<div class="opts">${ord(q).map(j=>{const w=st.wrong.includes(j),y=st.done&&j===0;return `<button class="opt ${y?'ok':w?'no':''}" data-a="${act}" data-j="${j}" ${w||st.done?'disabled':''}>${q.a[j]}</button>`}).join('')}</div>`;

const warm=()=>{const i=S.w.i;
  if(i>=3)return `<h2>${S.w.first===3?'Tres de tres':S.w.first===2?'Dos a la primera':'Ya calentaste'}</h2><p>${M.warmEnd}</p><div><button class="go" data-a="next">Seguir</button></div>`;
  const q=WQ(i),right=isN(q)?S.w.ok:S.w.tried.includes(0),bad=S.w.tried.length&&!right,st={done:right,wrong:S.w.tried.filter(j=>j!==0),val:S.w.val};
  return `${i===0?chat(M.chat[1]):''}<div><h2>Tres rápidas antes de empezar</h2><p class="es">Pregunta ${i+1} de 3. Si fallas, intenta otra vez.</p></div><div class="q"><p>${esc(q.q)}</p>${ask(q,st,'warm','wchk')}${bad?`<div class="note" role="status"><strong>Todavía no.</strong> ${S.w.tried.length>1||isN(q)?q.w:'Léela otra vez despacio y descarta una.'}</div>`:''}${right?`<div class="note ok" role="status">${isN(q)?`<b>${q.a}</b>. `:''}${q.w}</div><div><button class="go" data-a="wnext">${i<2?'Siguiente':'Terminar'}</button></div>`:''}</div>`};

const lesson=k=>(S.l[k]?'':chat(M.chat[k]))+learn(LES[k],S.l[k]);
const tasks=k=>{const T=TK[k],st=S.k[k],L=list(k),n=L.length,main=T.t.length,x=st.i>=main;
  const path=L.slice(0,st.i).map((t,j)=>`<li><strong>${t.s}.</strong> ${t.q} <b>${isN(t)?t.a+(t.u?' '+t.u:''):t.a[0]}</b>${st.res[j]?'':' (vista)'}</li>`).join('');
  let h=`${st.i===0&&!st.tries&&M.chat[k]?chat(M.chat[k]):''}<div><h2>${T.h}</h2><p class="es">${T.es}</p></div>${T.fig||''}${path?`<ol class="path">${path}</ol>`:''}`;
  if(st.i>=n)return h+`<div class="note ok" role="status"><strong>Listo.</strong> ${T.sum}</div>${meme(M.meme[k])}${k===3?'<div class="note ok"><strong>Pausa de una canción.</strong> Pon la que quieras, baila y vuelve cuando se acabe. Una, no el álbum.</div>':''}<div><button class="go" data-a="next">${T.next}</button></div>`;
  const t=L[st.i],bad=st.tries>0&&!st.done,gold=x&&st.x==='up';
  h+=`<div class="q ${gold?'gold':''}">${gold?'<span class="tag">Luz dorada: vale doble</span>':''}<p><span class="es">${x?'Reto extra':`Reto ${st.i+1} de ${main}`}, ${t.s}</span><br>${t.q}</p>${t.fig||''}${ask(t,st,'tmc','chk')}`;
  if(bad)h+=`<div class="note" role="status"><strong>Todavía no.</strong> ${t.hint}</div>${st.tries>=3?'<div><button class="quiet" data-a="sol">Ver la solución</button></div>':''}`;
  if(st.done)h+=`${isN(t)?`<div class="mine">${st.sol?'La respuesta es':'Tu respuesta:'} <b>${t.a}${t.u?' '+t.u:''}</b></div>`:''}<div class="note ok" role="status">${st.sol?'':'<strong>Correcto.</strong> '}${t.ok}</div><div><button class="go" data-a="tnext">${st.i<main-1?'Siguiente reto':'Seguir'}</button></div>`;
  return h+`</div><div><button class="quiet" data-a="relearn">Ver la explicación otra vez</button></div>`};

const open=()=>{const i=S.oi,q=M.open[i],o=S.o[i],ready=o.v===0&&o.n===q.n;
  if(!S.l[6])return (S.l['6s']?'':chat(M.chat[6]))+learn(M.C,S.l['6s']);
  const vs=q.v.map((_,j)=>j).sort((x,y)=>hash(q.q+q.v[x])-hash(q.q+q.v[y]));
  const chips=(js,lab,cur,ans,k)=>`<div class="chips">${js.map(j=>`<button class="opt ${cur===j?(j===ans?'ok':'no'):''}" data-a="pick" data-k="${k}" data-j="${j}" ${cur===ans?'disabled':''}>${lab(j)}</button>`).join('')}</div>`;
  let h=`<div><h2>${q.h}</h2><p class="es">${q.es}</p></div>${q.fig||''}<div class="q"><p>${q.q} <span class="es">[${q.m} marks]</span></p>`;
  if(o.st===0){
    h+=`<h3>¿Qué verbo manda aquí?</h3>${chips(vs,j=>q.v[j],o.v,0,'v')}${o.v===0?`<div class="note ok">${q.vw}</div><h3>¿Cuántas partes te piden?</h3>${chips([1,2,3,4],j=>j,o.n,q.n,'n')}`:''}${ready?`<div class="note ok">${q.nw}</div><h3><label for="ans">Tu respuesta, en inglés</label></h3><textarea id="ans" data-f="t">${esc(o.t)}</textarea>${o.hint?`<div class="note">${q.hint}</div>`:''}<div class="row"><button class="go" data-a="mark" ${words(o.t)<4?'disabled':''}>Corregir mi respuesta</button>${o.hint?'':'<button class="quiet" data-a="hint">Dame una pista</button>'}</div><p class="es">La pista no quita puntos. Escribe algo aunque dudes: en blanco siempre vale cero.</p>`:''}</div><div><button class="quiet" data-a="relearn">Ver la explicación otra vez</button></div>`;
    return h}
  h+=`<div class="mine">${esc(o.t)}</div></div><div class="q"><p>Ahora tú eres la profesora</p><p class="es">Marca solo lo que de verdad está escrito en tu respuesta.</p><div>${q.c.map((c,j)=>`<label class="ck"><input type="checkbox" data-c="${j}" ${o.k[j]?'checked':''} ${o.st>1?'disabled':''}><span>${c}</span></label>`).join('')}</div>`;
  if(o.st===1)return h+`<div><button class="go" data-a="score">Confirmar mis puntos</button></div></div>`;
  const full=marks(o)===q.m;
  h+=`<div class="note ${full?'ok':''}" role="status"><strong>${marks(o)} de ${q.m}.</strong> ${full?'Completa. Te llevas los 20 puntos extra.':'Te falta poco: arréglala y ganas 20 puntos extra.'}</div></div>`;
  if(!full&&!o.fixed)return h+`<div class="q"><p><label for="fix">Escribe la frase que faltaba</label></p><p class="es">Con tus palabras. No hace falta repetir todo.</p><textarea id="fix" data-f="fix">${esc(o.fix)}</textarea><div><button class="go" data-a="fixed" ${words(o.fix)<4?'disabled':''}>Guardar mi mejora</button></div></div>`;
  return h+`<div class="q"><p>Una respuesta que sacaría todo</p><p style="white-space:pre-line">${q.model}</p><p class="es">Hay otras formas correctas de decirlo.</p>${i===M.open.length-1?meme(M.meme[6]):''}<div><button class="go" data-a="onext">${i<M.open.length-1?'Siguiente pregunta':'A la prueba final'}</button></div></div>`};

const fin=()=>{const i=S.f.i;
  if(i>=5)return `<h2>${S.f.ok} de 5 sin mirar</h2><p>${S.f.miss.length?'Lo que falta vuelve otro día con otra cara. Así es como se queda en la memoria.':'Eso ya es tuyo. En unos días te lo vuelvo a preguntar para que no se escape.'}</p><div><button class="go" data-a="next">Terminar el capítulo</button></div>`;
  const q=M.final[i],p=S.f.pick,done=p!==null,ok=done&&(isN(q)?same(p,q.a):p===0);
  return `<div><h2>Ahora sin ayudas</h2><p class="es">Pregunta ${i+1} de 5. Una sola oportunidad. Puedes usar papel.</p></div><div class="q"><p>${q.q}</p>${ask(q,{done,wrong:done&&!isN(q)&&p!==0?[p]:[],val:S.f.val},'fin','fchk')}${done?`<div class="note ${ok?'ok':''}" role="status">${ok?'<strong>Bien.</strong> ':'<strong>Todavía no, y está bien.</strong> '}${isN(q)&&!ok?`Era <b>${q.a}</b>. `:''}${q.w}</div><div><button class="go" data-a="fnext">${i<4?'Siguiente':'Ver cómo me fue'}</button></div>`:''}</div>`};

const rate=()=>{const ch=(k,a)=>`<div class="chips">${a.map(t=>`<button class="opt" aria-pressed="${S.r[k]===t}" style="${S.r[k]===t?'border-color:var(--colony);font-weight:700':''}" data-a="rate" data-k="${k}" data-v="${t}">${t}</button>`).join('')}</div>`;
  return `<div><h2>¿Qué tal este capítulo?</h2><p class="es">Di la verdad: con esto se cambian los siguientes.</p></div><div class="q"><h3>¿Te entretuvo?</h3>${ch('fun',['Me aburrió','Normal','Me gustó'])}<h3>¿Cómo lo sentiste?</h3>${ch('hard',['Muy fácil','Bien','Muy difícil'])}<h3>¿Qué te sirvió más?</h3>${ch('more',['Las animaciones','Los retos paso a paso','La historia'])}<h3><label for="rtxt">¿Qué le cambiarías?</label></h3><textarea id="rtxt" data-r="txt">${esc(S.r.txt)}</textarea><div><button class="go" data-a="end" ${S.r.fun&&S.r.hard?'':'disabled'}>Ver cómo termina</button></div></div>`};
const tsum=k=>{const r=S.k[k].res;return `${r.filter(x=>x>=10).length} de ${r.length} a la primera${S.k[k].x==='up'?', con reto dorado':''}`};
const report=()=>`CAPÍTULO ${M.n}: ${M.t.toUpperCase()} (${M.m})
Puntos: ${pts()}. Racha más larga: ${S.best||0}
Repaso: ${S.w.first} de 3 a la primera (${S.w.res.map(([c,v])=>C[c][0]+(v?'':' x')).join(', ')})
${TK[3].h}: ${tsum(3)}
${TK[5].h}: ${tsum(5)}
Retos que le costaron: ${[3,5].flatMap(k=>list(k).filter((t,j)=>S.k[k].res[j]<10).map(t=>t.q)).join(' / ')||'ninguno'}
Sin mirar, al final: ${S.f.ok} de 5${S.f.miss.length?' (falló: '+S.f.miss.map(i=>M.final[i].k).join(', ')+')':''}
Tiempo: ${Math.max(1,Math.round((S.t1-S.t0)/60000))} min

${M.open.map((q,i)=>{const o=S.o[i];return `${q.q}\nRespuesta: ${o.t.trim()}\nPuntos: ${marks(o)} de ${q.m}${o.hint?' (con pista)':''}${o.fix.trim()?`\nMejora: ${o.fix.trim()}`:''}`}).join('\n\n')}

Le pareció: ${S.r.fun} / ${S.r.hard}
Le sirvió más: ${S.r.more||'sin respuesta'}
Cambiaría: ${S.r.txt.trim()||'nada escrito'}`;
const end=()=>{const kn=M.final.filter((q,i)=>!S.f.miss.includes(i)),ms=M.final.filter((q,i)=>S.f.miss.includes(i)),nx=(window.CAPS||[]).find(c=>c.n===M.n+1);
  return `${chat(M.end)}<div><h2>${nx?'Continúa en el capítulo '+nx.n:'Fin de la temporada'}</h2></div><div><p class="score">${pts()}</p><h3>puntos en este capítulo</h3></div><p>Recordaste ${S.f.ok} de 5 sin mirar. ${M.proud}</p>${kn.length?`<div class="note ok"><strong>Esto ya lo sabes sin mirar:</strong><ul style="margin:8px 0 0;padding-left:20px">${kn.map(q=>`<li>${q.k}</li>`).join('')}</ul></div>`:''}${ms.length?`<div class="note"><strong>Todavía en camino:</strong> ${ms.map(q=>q.k).join(', ')}. En la terraza lo cierras.</div>`:''}<div class="row">${nx?`<a class="go" href="../${nx.n}/">Capítulo ${nx.n}: ${nx.t}</a>`:''}<a class="quiet" style="margin:0" href="../">Ir a la terraza</a></div><p class="es">Tu papá ya recibió un aviso con tus puntos. Tus respuestas van solo en el informe de abajo.</p><div class="q"><p><label for="rep">Tu informe</label></p><p class="es">Cópialo y mándaselo a tu papá por WhatsApp.</p><textarea id="rep" readonly>${esc(report())}</textarea><div class="row"><button class="go" data-a="copy">Copiar informe</button><span id="msg" role="status"></span></div></div><div><button class="quiet" data-a="reset">Empezar de nuevo</button><div id="sure" hidden class="note" style="margin-top:12px">Se borra lo que escribiste en este capítulo. <button class="quiet" data-a="wipe">Sí, borrar</button></div></div>`};

const draw=up=>{const s=S.s;
  app.innerHTML=s===0?home():top()+`<main>${s===1?warm():s===2||s===4?lesson(s):s===3||s===5?(S.l[s-1]===0?learn(LES[s-1],1):tasks(s)):s===6?open():s===7?fin():s===8?rate():end()}</main>`;
  save();if(up){scrollTo(0,0);const h=app.querySelector('h2');if(h){h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})}}};
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,j=+b.dataset.j,o=S.o[S.oi],st=S.k[S.s],t=st&&list(S.s)[st.i];let up=false;const before=S.s?pts():0;
  const right=()=>{st.done=1;const g=st.x==='up'&&st.i>=TK[S.s].t.length;st.res[st.i]=(st.tries?5:10)*(g?2:1);hit(!st.tries)};
  const wOk=()=>{S.w.ok=1;const f=S.w.tried.filter(x=>x!==0).length===0;S.w.pts+=10;if(f)S.w.first++;S.w.res[S.w.i]=[WQ(S.w.i).c,f?1:0];hit(f)};
  const fAns=(v,ok)=>{S.f.pick=v;if(ok)S.f.ok++;else S.f.miss.push(S.f.i);hit(ok)};
  if(a==='mute')S.mute=!S.mute;
  if(a==='step'){const f=b.closest('.scene'),c=M.scenes[f.dataset.k].c,n=(+f.dataset.st+1)%c.length;f.dataset.st=n;f.querySelector('figcaption').textContent=c[n];b.textContent=n===c.length-1?'Ver otra vez':'Siguiente paso';return}
  if(a==='next'){if(!S.t0)S.t0=Date.now();if(S.s===0&&!S.w.q.length)S.w.q=warmUp();S.s++;up=true;ping(S.s)}
  if(a==='warm'){S.w.tried.push(j);if(j===0)wOk();else hit(false)}
  if(a==='wchk'){if(same(num(S.w.val),WQ(S.w.i).a))wOk();else{S.w.tried.push(-1);hit(false)}}
  if(a==='wnext'){S.w.i++;S.w.tried=[];S.w.val='';S.w.ok=0;up=true}
  if(a==='learned'){if(S.s===6)S.l[6]=S.l['6s']=1;else if(S.s===2||S.s===4){S.l[S.s]=1;S.s++;ping(S.s)}else S.l[S.s-1]=1;up=true}
  if(a==='relearn'){if(S.s===6)S.l[6]=0;else S.l[S.s-1]=0;up=true}
  if(a==='chk'){if(same(num(st.val),t.a))right();else{st.tries++;hit(false)}}
  if(a==='tmc'){if(j===0)right();else{st.tries++;st.wrong.push(j);hit(false)}}
  if(a==='sol'){st.done=1;st.sol=1;st.res[st.i]=0}
  if(a==='tnext'){st.i++;st.tries=0;st.wrong=[];st.val='';st.done=0;st.sol=0;up=true;
    if(st.i===TK[S.s].t.length&&!st.x){const r=st.res.filter(x=>x>=10).length/st.i;st.x=r>=.8?'up':r<.5?'down':'mid'}}
  if(a==='fin')fAns(j,j===0);
  if(a==='fchk'){const v=num(S.f.val);if(!Number.isFinite(v))return;fAns(v,same(v,M.final[S.f.i].a))}
  if(a==='fnext'){S.f.i++;S.f.pick=null;S.f.val='';up=true}
  if(a==='pick'){const k=b.dataset.k,first=o[k]===null,q=M.open[S.oi];o[k]=j;hit(first&&j===(k==='v'?0:q.n))}
  if(a==='hint')o.hint=1;
  if(a==='mark'){o.st=1;up=true}
  if(a==='score')o.st=2;
  if(a==='fixed')o.fixed=1;
  if(a==='onext'){if(S.oi<M.open.length-1)S.oi++;else{S.s=7;ping(7)}up=true}
  if(a==='rate')S.r[b.dataset.k]=b.dataset.v;
  if(a==='end'){S.t1=Date.now();S.s=9;up=true;close();ping(9)}
  if(a==='reset'){document.getElementById('sure').hidden=false;return}
  if(a==='wipe'){S=fresh();up=true}
  if(a==='copy'){const m=document.getElementById('msg'),r=document.getElementById('rep');const bad=()=>{r.focus();r.select();m.textContent='Selecciona el texto y cópialo.'};
    try{navigator.clipboard.writeText(r.value).then(()=>m.textContent='Informe copiado',bad)}catch{bad()}return}
  draw(up);const won=S.s?pts()-before:0;if(won>0)cheer(won);
  if(a==='chk'&&!st.done||a==='wchk'&&!S.w.ok)app.querySelector('#num')?.focus()});
app.addEventListener('input',e=>{const t=e.target,o=S.o[S.oi];
  if(t.dataset.n!==undefined){if(S.s===1)S.w.val=t.value;else if(S.s===7)S.f.val=t.value;else S.k[S.s].val=t.value;const b=t.parentElement.querySelector('button');if(b)b.disabled=!t.value.trim()}
  if(t.dataset.f){o[t.dataset.f]=t.value;const b=app.querySelector(t.dataset.f==='t'?'[data-a=mark]':'[data-a=fixed]');if(b)b.disabled=words(t.value)<4}
  if(t.dataset.r)S.r[t.dataset.r]=t.value;
  if(t.dataset.c)o.k[+t.dataset.c]=t.checked;
  save()});
app.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.n!==undefined)e.target.parentElement.querySelector('button')?.click()});
let s0;try{s0=JSON.parse(localStorage.getItem(KEY))}catch{}
S=s0&&s0.k&&s0.f&&s0.o?.length===M.open.length?s0:fresh();draw();
}
