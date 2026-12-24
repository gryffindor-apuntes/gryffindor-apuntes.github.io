/* El ruido del papel. No hay ningún archivo de sonido: se fabrica aquí, una sola vez, sumando
   crujido (miles de chasquidos diminutos), aire (ruido que sube y baja) y el golpe blando de la hoja al caer. */
(function(){
'use strict';
var ctx = null, crudos = {}, sonidos = {}, salida = null, quiere = true, ultimo = -1, pedidos = false, SR = 32000;
try { quiere = localStorage.getItem('cuaderno-papel') !== 'no'; } catch (e) {}

function azar(s){ return function(){ s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }   /* con semilla: siempre salen los mismos */
function filtro(sr, f, q){                      /* pasabanda de dos polos cuya frecuencia puede cambiar en marcha */
  var b = 0, l = 0, o = { f:f, da:function(x){ var g = Math.tan(Math.PI * Math.min(o.f, sr * .45) / sr), k = 1 / q, a = 1 / (1 + g * (g + k)), h = (x - (g + k) * b - l) * a, v = g * h + b, w; b = g * h + v; w = g * v + l; l = g * v + w; o.bajo = w; return v * k; } };
  return o;
}
function cima(t, a, b, c){ return t < a || t > c ? 0 : t < b ? Math.sin((t - a) / (b - a) * Math.PI / 2) : Math.pow(Math.cos((t - b) / (c - b) * Math.PI / 2), 1.4); }   /* sube de a a b y baja hasta c */

function fabrica(sr, semilla, o){               /* o: dura, coge, vuela, cae (cuánto de cada cosa), grave */
  var r = azar(semilla), n = Math.round(sr * o.dura), s = new Float32Array(n), cae = o.dura * (.66 + .08 * r()), i, t;
  var crujen = [1500, 2700, 4300, 6900].map(function(f){ return filtro(sr, f * (.85 + .3 * r()) * o.grave, 1.7); }), pesa = [.5, .9, 1, .55], aire = filtro(sr, 900, .8), soplo = filtro(sr, 5200 * o.grave, .6), golpe = filtro(sr, 175 * o.grave, .9), fuera = filtro(sr, 90, .7);
  var olas = [r() * 6, r() * 6, r() * 6], pliegues = []; for (i = 0; i < 5; i++) pliegues.push([o.dura * (.1 + .6 * r()), .012 + .03 * r(), .5 + r()]);   /* dobleces: ratitos en los que cruje más */
  var alto = 0;
  for (i = 0; i < n; i++) {
    t = i / sr; var u = t / o.dura;
    var coge = o.coge * Math.exp(-Math.pow((t - .018) / .022, 2)), vuelo = o.vuela * cima(t, 0, cae * .55, cae * 1.12), poso = o.cae * (t > cae ? Math.exp(-(t - cae) / .034) : Math.exp(-Math.pow((t - cae) / .012, 2)));
    var extra = 0; pliegues.forEach(function(p){ extra += p[2] * Math.exp(-Math.pow((t - p[0]) / p[1], 2)); });
    var densidad = (coge * 4200 + vuelo * (900 + 2600 * extra) + poso * 3800) / sr, x = 0;
    if (r() < densidad) { x = Math.pow(r(), 2.8) * (r() < .5 ? -1 : 1) * 9; }               /* pocos chasquidos fuertes y muchísimos flojos */
    var c = 0; crujen.forEach(function(f, k){ c += f.da(x) * pesa[k]; });
    var ruido = r() * 2 - 1, tiembla = .72 + .16 * Math.sin(t * 132 + olas[0]) + .12 * Math.sin(t * 211 + olas[1]) + .10 * Math.sin(t * 61 + olas[2]);
    aire.f = (620 + 2100 * Math.sin(Math.PI * Math.min(1, u * 1.15))) * o.grave;
    var a = aire.da(ruido) * vuelo * tiembla * .85 + soplo.da(r() * 2 - 1) * (vuelo * tiembla * .30 + coge * .22 + poso * .26);
    golpe.da(ruido); var g = golpe.bajo * poso * 2.6 * o.golpe;
    x = c * (coge + vuelo * .8 + poso) * .62 + a + g; fuera.da(x); x -= fuera.bajo;
    s[i] = x * Math.min(1, i / 60) * Math.min(1, (n - i) / (sr * .05)); alto = Math.max(alto, Math.abs(s[i]));
  }
  for (i = 0; i < n; i++) s[i] = Math.tanh(s[i] / alto * 2.4) * .72;     /* redondea los picos para que no pinche */
  return s;
}
var RECETAS = { hoja:{ dura:.60, coge:.8, vuela:1, cae:.8, grave:1, golpe:1 }, roce:{ dura:.24, coge:1, vuela:.55, cae:.12, grave:1.05, golpe:0 }, tapa:{ dura:.72, coge:.35, vuela:.55, cae:1.1, grave:.55, golpe:3.4 } };

function pide(){                                /* se hace en un hilo aparte, para no frenar la página */
  if (pedidos || !quiere) return; pedidos = true;
  var lista = []; Object.keys(RECETAS).forEach(function(k, j){ for (var i = 0; i < (k === 'hoja' ? 5 : 2); i++) lista.push([k, 91 + j * 40 + i * 7]); });
  function llega(k, s){ (crudos[k] = crudos[k] || []).push(s); }
  try {
    var w = new Worker(URL.createObjectURL(new Blob([[azar, filtro, cima, fabrica].join('\n') + '\nonmessage=function(e){e.data[1].forEach(function(p){var s=fabrica(' + SR + ',p[1],e.data[0][p[0]]);postMessage([p[0],s],[s.buffer])})}'], { type:'text/javascript' })));
    w.onmessage = function(e){ llega(e.data[0], e.data[1]); lista.shift(); if (!lista.length) w.terminate(); }; w.postMessage([RECETAS, lista]);
  } catch (e) { (function una(){ var p = lista.shift(); if (p) setTimeout(function(){ llega(p[0], fabrica(SR, p[1], RECETAS[p[0]])); una(); }, 80); })(); }
}
function prepara(){                             /* el navegador solo deja abrir el audio después de un toque */
  if (ctx || !quiere) return; var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  ctx = new A(); salida = ctx.createBiquadFilter(); salida.type = 'lowpass'; salida.frequency.value = 7000; salida.Q.value = .4; var g = ctx.createGain(); g.gain.value = .55; salida.connect(g); g.connect(ctx.destination);
}
function suena(que, vol, ritmo, de, a, dura){   /* de → a: por dónde pasa, de -1 (izquierda) a 1 (derecha) */
  if (!quiere) return; pide(); prepara(); if (!ctx) return; if (ctx.state === 'suspended') ctx.resume();
  (crudos[que] || []).splice(0).forEach(function(s){ var b = ctx.createBuffer(1, s.length, SR); b.getChannelData(0).set(s); (sonidos[que] = sonidos[que] || []).push(b); });
  var l = sonidos[que]; if (!l) return; var i = Math.floor(Math.random() * l.length); if (i === ultimo) i = (i + 1) % l.length; ultimo = i;
  var f = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime + .005; f.buffer = l[i]; f.playbackRate.value = ritmo * (.94 + Math.random() * .12); g.gain.value = vol * (.86 + Math.random() * .28); f.connect(g);
  if (ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.setValueAtTime(de, t); p.pan.linearRampToValueAtTime(a, t + dura); g.connect(p); p.connect(salida); } else g.connect(salida);
  f.start(t); hechos++;
}
var hechos = 0;
document.addEventListener('cuaderno-vuela', function(e){
  var d = e.detail, s = d.dura / 1000, lado = .38 * d.hacia; if (document.hidden) return;
  if (d.tapa) suena('tapa', .75, .72 / (s * .82), lado, -lado, s * .8);
  else suena('hoja', d.total > 1 ? .62 - .07 * d.orden : .8, .60 / (s * .74), lado, -lado, s * .7);
});
document.addEventListener('cuaderno-roce', function(){ suena('roce', .34, 1, 0, 0, .1); });
document.addEventListener('cuaderno-listo', function(){ setTimeout(pide, 400); });
['pointerup', 'keydown'].forEach(function(n){ document.addEventListener(n, function otra(){ if (!quiere) return; document.removeEventListener(n, otra, true); prepara(); }, true); });   /* con el primer toque se abre el audio, para que la primera hoja ya suene */

window.Papel = {
  estado:function(){ return { quiere:quiere, audio:ctx && ctx.state, hechos:hechos, listos:Object.keys(sonidos).concat(Object.keys(crudos)) }; },
  quiere:function(){ return quiere; }, fabrica:fabrica, RECETAS:RECETAS,
  pon:function(v, callada){ quiere = v; if (v) pide(); try { localStorage.setItem('cuaderno-papel', v ? 'si' : 'no'); } catch (e) {} if (v && !callada) suena('hoja', .8, 1, .3, -.3, .4); },
  estrena:function(v){ var hay = null; try { hay = localStorage.getItem('cuaderno-papel'); } catch (e) {} if (hay === null) window.Papel.pon(v, true); }   /* quien entra sin música y no ha elegido nada, tampoco oye las hojas */
};
})();
