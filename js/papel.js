/* El sonido de las hojas. Son hojas de verdad, grabadas: van una detrás de otra en audio/hojas.mp3 (de dónde salen, en README.md).
   TROZOS dice en qué segundo empieza cada una, cuánto dura y cuánto tarda en posarse. Con eso, la palmada cae justo cuando la hoja toca el otro lado. */
(function(){
'use strict';
var TROZOS = {
  hoja:[[0.09, 0.935, 0.616], [1.115, 0.994, 0.72], [2.2, 0.636, 0.327], [2.925, 0.932, 0.563], [3.947, 0.942, 0.579], [4.979, 0.928, 0.46]],
  roce:[[5.997, 0.359, 0.12], [6.446, 0.397, 0.12]],
  tapa:[[6.933, 1.165, 0.8], [8.188, 1.174, 0.8]]
};
var VER = (/\?v=\w+/.exec(document.currentScript.src) || [''])[0], ctx = null, salida = null, grabado = null, pedido = null, quiere = true, ultimo = null, hechos = 0;
try { quiere = localStorage.getItem('cuaderno-papel') !== 'no'; } catch (e) {}

function pide(){                                /* se descarga y se prepara antes de la primera hoja; si falla la red, se vuelve a pedir con la siguiente */
  return pedido = pedido || fetch('audio/hojas.mp3' + VER).then(function(r){ if (!r.ok) throw new Error('sonido'); return r.arrayBuffer(); }).then(function(b){
    return new Promise(function(si, no){ new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 44100).decodeAudioData(b, si, no); });
  }).then(function(b){ grabado = b; }).catch(function(){ pedido = null; });
}
function prepara(){                             /* el navegador solo deja abrir el audio después de un toque */
  if (ctx || !quiere) return; var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  ctx = new A(); salida = ctx.createGain(); salida.gain.value = .8; salida.connect(ctx.destination);
}
/* que: hoja, roce o tapa. cae: dentro de cuántos segundos tiene que posarse. de y a: por dónde pasa, de -1 (izquierda) a 1 (derecha) */
function suena(que, vol, cae, de, a){
  if (!quiere) return; prepara(); if (!grabado) pide(); if (!ctx || !grabado) return; if (ctx.state === 'suspended') ctx.resume();
  if (ctx.outputLatency > .04) cae = Math.max(cae / 2, cae + .04 - ctx.outputLatency);      /* con auriculares sin cable el sonido llega tarde: se adelanta */
  /* una de las que tardan parecido, y nunca dos veces seguidas la misma */
  var l = TROZOS[que].filter(function(x){ return x !== ultimo; }).sort(function(x, y){ return Math.abs(x[2] - cae) - Math.abs(y[2] - cae); }), x = ultimo = l[Math.floor(Math.random() * Math.min(4, l.length))];
  /* va un poco más deprisa o más despacio. Lo que aún falte para cuadrar se espera, y lo que sobre se quita del principio */
  var ritmo = Math.max(.94, Math.min(1.1, x[2] / cae)) * (.98 + Math.random() * .04), falta = cae - x[2] / ritmo, salta = Math.max(0, -falta * ritmo), t = ctx.currentTime + .005 + Math.max(0, falta);
  var f = ctx.createBufferSource(), g = ctx.createGain(); f.buffer = grabado; f.playbackRate.value = ritmo; vol *= .88 + Math.random() * .2;
  g.gain.setValueAtTime(salta ? 0 : vol, t); if (salta) g.gain.linearRampToValueAtTime(vol, t + .04); f.connect(g);
  if (ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.setValueAtTime(de, t); p.pan.linearRampToValueAtTime(a, t + cae); g.connect(p); p.connect(salida); } else g.connect(salida);
  f.start(t, x[0] + salta, x[1] - salta); hechos++;
}
document.addEventListener('cuaderno-vuela', function(e){
  var d = e.detail, s = d.dura / 1000, lado = .38 * d.hacia; if (document.hidden) return;
  if (d.dedo) { if (!d.tapa) roza(); return; }                               /* la lleva el dedo: sonará al soltarla */
  if (d.tapa) suena('tapa', .9, s * .80, lado, -lado); else suena('hoja', d.total > 1 ? .66 - .07 * d.orden : .85, s * (d.toca || .63), lado, -lado);      /* en qué parte del camino toca cada una al otro lado */
});
document.addEventListener('cuaderno-suelta', function(e){ var d = e.detail; suena(d.tapa ? 'tapa' : 'hoja', .8, d.cae, .15 * d.hacia, -.38 * d.hacia); });
function roza(){ suena('roce', .30, .12, 0, 0); }
document.addEventListener('cuaderno-roce', roza);
document.addEventListener('cuaderno-listo', function(){ setTimeout(function(){ if (quiere) pide(); }, 400); });
['pointerup', 'keydown'].forEach(function(n){ document.addEventListener(n, function otra(){ if (!quiere) return; document.removeEventListener(n, otra, true); prepara(); }, true); });   /* con el primer toque se abre el audio, para que la primera hoja ya suene */

window.Papel = {
  estado:function(){ return { quiere:quiere, audio:ctx && ctx.state, listo:!!grabado, hechos:hechos }; },
  quiere:function(){ return quiere; },
  pon:function(v, callada){ quiere = v; try { localStorage.setItem('cuaderno-papel', v ? 'si' : 'no'); } catch (e) {} if (!v) return; prepara(); pide().then(function(){ if (!callada) suena('hoja', .85, .6, .3, -.3); }); },   /* al encenderlo se oye una, de muestra */
  estrena:function(v){ var hay = null; try { hay = localStorage.getItem('cuaderno-papel'); } catch (e) {} if (hay === null) window.Papel.pon(v, true); }   /* quien entra sin música y no ha elegido nada, tampoco oye las hojas */
};
})();
