/* El ruido del papel. No hay ningún archivo de sonido: se fabrica aquí, una sola vez.
   Una hoja que pasa es, sobre todo, aire y papel que se comba: sopla grave y liso (entre 1.000 y 2.000 Hz), crece y se va,
   y al final se posa con una palmada blanda. Nada de chasquidos agudos y seguidos: eso suena a velcro. */
(function(){
'use strict';
var ctx = null, crudos = {}, sonidos = {}, salida = null, quiere = true, ultimo = {}, pedidos = false, SR = 32000, hechos = 0;
try { quiere = localStorage.getItem('cuaderno-papel') !== 'no'; } catch (e) {}

function azar(s){ return function(){ s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }   /* con semilla: siempre salen los mismos */
function filtro(sr, f, q){                      /* pasabanda de dos polos cuya frecuencia puede cambiar en marcha; en «bajo» queda lo grave */
  var b = 0, l = 0, o = { f:f, bajo:0, da:function(x){ var g = Math.tan(Math.PI * Math.min(o.f, sr * .45) / sr), k = 1 / q, a = 1 / (1 + g * (g + k)), h = (x - (g + k) * b - l) * a, v = g * h + b, w; b = g * h + v; w = g * v + l; l = g * v + w; o.bajo = w; return v * k; } };
  return o;
}
function vaiven(r, hz, db){                     /* un volumen que sube y baja a su aire, sin escalones: hz veces por segundo, hasta db decibelios */
  var p = []; return function(t){ var x = t * hz, i = Math.floor(x), u = x - i; while (p.length < i + 2) p.push(r() * 2 - 1); u = u * u * (3 - 2 * u); return Math.pow(10, db / 20 * (p[i] + (p[i + 1] - p[i]) * u)); };
}
function monte(u, a, b, c){ return u <= a || u >= c ? 0 : Math.pow(u < b ? Math.sin((u - a) / (b - a) * Math.PI / 2) : Math.cos((u - b) / (c - b) * Math.PI / 2), 2); }     /* sube de a a b y baja hasta c */
function golpe(d, sube, baja){ return d < 0 ? 0 : Math.min(1, d / sube) * Math.exp(-d / baja); }

/* o: cae (a los cuántos segundos se posa), tono (menos de 1: más grande y más grave), techo (por encima de qué frecuencia se apaga),
   roza, vuela, posa y sordo (cuánto hay del dedo, del vuelo, de la palmada y del golpe hondo), hondo y nota (lo que dura ese golpe y su frecuencia), combas (cuántas), nivel */
function fabrica(sr, semilla, o){
  var r = azar(semilla), cae = o.cae * (.97 + .06 * r()), n = Math.round(sr * (o.cae + .34)), s = new Float32Array(n), tono = o.tono * (.92 + .16 * r()), cima = .42 + .10 * r(), ancho = .23 + .05 * r(), i, j, k, t, u;
  function ruido(){ return r() + r() - 1; }
  function paso(u){ var d = (u - cima) / (u < cima ? ancho : ancho * 1.25); return Math.exp(-d * d * 1.4); }             /* cuánto corre la hoja: casi nada, deprisa, casi nada */
  /* 1. el papel que se comba: soplidos cortísimos y blandos, cada uno en su tono, unos encima de otros */
  for (j = 0; j < o.combas; j++) {
    u = 0; for (k = 0; k < 40; k++) { u = r() * 1.05; if (r() < paso(u) + .05) break; }
    var f = filtro(sr, 1, 1.2 + 2 * r()), a = Math.sqrt(paso(u) + .012) * (.12 + .88 * Math.pow(r(), 2.8)), sube = .0015 + .003 * r(), baja = .005 + .013 * r(), i0 = Math.round(u * cae * sr), m = Math.min(n, i0 + Math.round(sr * (sube + baja * 6)));
    f.f = tono * 560 * Math.pow(4.2, r()) * (1.30 - .55 * Math.min(1, u));
    for (i = i0; i < m; i++) { t = (i - i0) / sr; s[i] += f.da(ruido()) * a * (t < sube ? t / sube : Math.exp(-(t - sube) / baja)) * o.vuela; }
  }
  /* 2. el roce y el aire, lisos y por debajo; 3. la hoja que se posa: una palmada blanda, con el aire que sale de debajo */
  var claro = filtro(sr, 3200, .6), medio = filtro(sr, 1400, .7), aire = filtro(sr, 480 * tono, .7), palma = filtro(sr, 1150 * tono, .75), chas = filtro(sr, 2700 * tono, .7), poso = filtro(sr, 1700 * tono, .6), sordo = filtro(sr, 200 * tono, .7), fuera = filtro(sr, 75, .7), oido = filtro(sr, 300, .7);
  var v1 = vaiven(r, 12, 5), v2 = vaiven(r, 50, 5.5), v3 = vaiven(r, 9, 4), v4 = vaiven(r, 45, 5), nota = o.nota * (.9 + .2 * r()), bota = .035 + .03 * r(), dentro = 0, fin = 1 - Math.exp(-2 * Math.PI * o.techo / sr), fuerza = 0, alto = 0, lento = 1 / (sr * .06);
  for (i = 0; i < n; i++) {
    t = i / sr; u = Math.min(1, t / cae); var d = t - cae, e = paso(t / cae), x = s[i], y;
    claro.f = (3700 - 1900 * u) * tono; medio.f = (1700 - 800 * u) * tono;
    x += (claro.da(ruido()) * e * e * .24 * v1(t) * v2(t) + medio.da(ruido()) * e * .36 * v3(t) * v2(t) + aire.da(ruido()) * (e * .40 + .30 * monte(t / cae, .70, .96, 1.08)) * v3(t)) * o.vuela;
    x += poso.da(ruido()) * (monte(t, -.004, .02, .12) * .10 * o.roza + (d > 0 ? Math.exp(-d / .06) * .08 : 0) * o.posa) * v2(t);
    sordo.da(ruido());
    x += (palma.da(ruido()) * (.7 * golpe(d, .003, .012) + .3 * golpe(d, .003, .045) + .22 * golpe(d - bota, .003, .018)) * 1.5 * v4(t) + chas.da(ruido()) * golpe(d, .0015, .006) * .5) * o.posa;
    x += (sordo.bajo * 2.2 + .55 * Math.sin(2 * Math.PI * nota * d * (1 + .5 * Math.exp(-Math.max(0, d) / .02)))) * golpe(d, .003, o.hondo) * o.sordo;
    fuera.da(x); x -= fuera.bajo; dentro += (x - dentro) * fin;
    s[i] = x = dentro * Math.min(1, i / 80) * Math.min(1, (n - i) / (sr * .06)); oido.da(x); y = x - oido.bajo; fuerza += (y * y - fuerza) * lento; alto = Math.max(alto, fuerza);
  }
  k = o.nivel / Math.sqrt(alto); for (i = 0; i < n; i++) { x = Math.abs(s[i] * k); s[i] = (s[i] < 0 ? -1 : 1) * (x < .7 ? x : .7 + .28 * Math.tanh((x - .7) / .28)); }     /* todos igual de fuertes, y los picos redondeados */
  return s;
}
var RECETAS = {
  hoja:{ semillas:[1, 27, 47, 35, 52, 3], cae:.60, tono:.92, techo:5000, roza:1, vuela:1, posa:.45, sordo:.20, hondo:.026, nota:110, combas:46, nivel:.17 },
  roce:{ semillas:[7, 3, 8], cae:.13, tono:1.1, techo:5000, roza:1.5, vuela:.6, posa:.05, sordo:0, hondo:.03, nota:110, combas:14, nivel:.15 },
  tapa:{ semillas:[9, 2], cae:.66, tono:.50, techo:3200, roza:.5, vuela:.40, posa:1.5, sordo:.55, hondo:.042, nota:88, combas:26, nivel:.12 }
};

function pide(){                                /* se hace en un hilo aparte, para no frenar la página */
  if (pedidos || !quiere) return; pedidos = true;
  var lista = []; Object.keys(RECETAS).forEach(function(k){ RECETAS[k].semillas.forEach(function(v){ lista.push([k, v]); }); });
  function llega(k, s){ (crudos[k] = crudos[k] || []).push(s); }
  try {
    var w = new Worker(URL.createObjectURL(new Blob([[azar, filtro, vaiven, monte, golpe, fabrica].join('\n') + '\nonmessage=function(e){e.data[1].forEach(function(p){var s=fabrica(' + SR + ',p[1],e.data[0][p[0]]);postMessage([p[0],s],[s.buffer])})}'], { type:'text/javascript' })));
    w.onmessage = function(e){ llega(e.data[0], e.data[1]); lista.shift(); if (!lista.length) w.terminate(); }; w.postMessage([RECETAS, lista]);
  } catch (e) { (function una(){ var p = lista.shift(); if (p) setTimeout(function(){ llega(p[0], fabrica(SR, p[1], RECETAS[p[0]])); una(); }, 80); })(); }
}
function prepara(){                             /* el navegador solo deja abrir el audio después de un toque */
  if (ctx || !quiere) return; var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  ctx = new A(); salida = ctx.createGain(); salida.gain.value = .6; salida.connect(ctx.destination);
  /* un poco de habitación alrededor: sin ella el papel suena pegado a la oreja */
  var n = Math.round(ctx.sampleRate * .26), b = ctx.createBuffer(2, n, ctx.sampleRate), sala = ctx.createConvolver(), g = ctx.createGain();
  [0, 1].forEach(function(c){ var s = b.getChannelData(c), r = azar(5 + c), v = 0; for (var i = Math.round(n * .025); i < n; i++) { v += ((r() * 2 - 1) - v) * .32; s[i] = v * Math.exp(-i / (ctx.sampleRate * .045)); } });
  sala.buffer = b; g.gain.value = .22; salida.connect(sala); sala.connect(g); g.connect(ctx.destination);
}
/* que: hoja, roce o tapa. cae: dentro de cuántos segundos tiene que posarse. de y a: por dónde pasa, de -1 (izquierda) a 1 (derecha) */
function suena(que, vol, cae, de, a){
  if (!quiere) return; pide(); prepara(); if (!ctx) return; if (ctx.state === 'suspended') ctx.resume();
  (crudos[que] || []).splice(0).forEach(function(s){ var b = ctx.createBuffer(1, s.length, SR); b.getChannelData(0).set(s); (sonidos[que] = sonidos[que] || []).push(b); });
  var l = sonidos[que]; if (!l) return; var i = Math.floor(Math.random() * l.length); if (i === ultimo[que]) i = (i + 1) % l.length; ultimo[que] = i;
  var f = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime + .005, va = RECETAS[que].cae, ritmo = Math.max(.85, Math.min(1.2, va / cae)) * (.97 + Math.random() * .06), salta = Math.max(0, va - cae * ritmo);      /* si hay prisa, se come el principio: así se posa a la vez que la hoja */
  f.buffer = l[i]; f.playbackRate.value = ritmo; vol *= .86 + Math.random() * .22; g.gain.setValueAtTime(salta ? 0 : vol, t); if (salta) g.gain.linearRampToValueAtTime(vol, t + .03); f.connect(g);
  if (ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.setValueAtTime(de, t); p.pan.linearRampToValueAtTime(a, t + cae); g.connect(p); p.connect(salida); } else g.connect(salida);
  f.start(t, salta); hechos++;
}
document.addEventListener('cuaderno-vuela', function(e){
  var d = e.detail, s = d.dura / 1000, lado = .38 * d.hacia; if (document.hidden) return;
  if (d.dedo) { if (!d.tapa) roza(); return; }                               /* la lleva el dedo: sonará al soltarla */
  if (d.tapa) suena('tapa', .9, s * .80, lado, -lado); else suena('hoja', d.total > 1 ? .66 - .07 * d.orden : .85, s * (d.toca || .63), lado, -lado);      /* en qué parte del camino toca cada una al otro lado */
});
document.addEventListener('cuaderno-suelta', function(e){ var d = e.detail; suena(d.tapa ? 'tapa' : 'hoja', .8, d.cae, .15 * d.hacia, -.38 * d.hacia); });
function roza(){ suena('roce', .30, RECETAS.roce.cae, 0, 0); }
document.addEventListener('cuaderno-roce', roza);
document.addEventListener('cuaderno-listo', function(){ setTimeout(pide, 400); });
['pointerup', 'keydown'].forEach(function(n){ document.addEventListener(n, function otra(){ if (!quiere) return; document.removeEventListener(n, otra, true); prepara(); }, true); });   /* con el primer toque se abre el audio, para que la primera hoja ya suene */

window.Papel = {
  estado:function(){ return { quiere:quiere, audio:ctx && ctx.state, hechos:hechos, listos:Object.keys(sonidos).concat(Object.keys(crudos)) }; },
  quiere:function(){ return quiere; }, fabrica:fabrica, RECETAS:RECETAS,
  pon:function(v, callada){ quiere = v; if (v) pide(); try { localStorage.setItem('cuaderno-papel', v ? 'si' : 'no'); } catch (e) {} if (v && !callada) suena('hoja', .85, .6, .3, -.3); },
  estrena:function(v){ var hay = null; try { hay = localStorage.getItem('cuaderno-papel'); } catch (e) {} if (hay === null) window.Papel.pon(v, true); }   /* quien entra sin música y no ha elegido nada, tampoco oye las hojas */
};
})();
