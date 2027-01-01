/* Lista de capítulos: la usan la terraza y el motor. last = paso final de esa página. */
window.CAPS=[
 {n:1,k:'mision-hospital-v2',t:'El hospital en alerta',m:'Biología',last:8},
 {n:2,k:'mision-luces-v1',t:'Las luces del apagón',m:'Matemáticas',last:9},
 {n:3,k:'mision-cap3-v1',t:'El jardín secreto',m:'Biología'},
 {n:4,k:'mision-cap4-v1',t:'Las mesas de la fiesta',m:'Matemáticas'},
 {n:5,k:'mision-cap5-v1',t:'La papa de la discordia',m:'Biología'},
 {n:6,k:'mision-cap6-v1',t:'La carta sin firma',m:'Biología'},
 {n:7,k:'mision-cap7-v1',t:'El día sin agua',m:'Global'},
 {n:8,k:'mision-cap8-v1',t:'El último vuelo',m:'Matemáticas'}
];
/* Ilustración de portada: cielo de la terraza con el objeto de cada capítulo. */
window.ART=o=>`<svg viewBox="0 0 420 420" aria-hidden="true"><circle cx="340" cy="66" r="32" fill="#ffe9a8"/><circle cx="328" cy="58" r="28" fill="#1b0a24"/>${[[40,60],[110,30],[190,80],[250,40],[385,150],[60,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join('')}<path d="M0 330h420v90H0z" fill="#2c1238"/><path d="M0 330h420" stroke="#6b2b4b" stroke-width="6"/><path d="M30 120q180 66 360 0" fill="none" stroke="#8a6a9a" stroke-width="3"/>${[0,1,2,3,4,5,6,7,8].map(i=>{const t=(i+.5)/9;return `<circle cx="${(30+360*t).toFixed(0)}" cy="${(120+132*t*(1-t)+9).toFixed(0)}" r="8" fill="${i%3?'#ffd34f':'#fff'}"/>`}).join('')}${o}</svg>`;
