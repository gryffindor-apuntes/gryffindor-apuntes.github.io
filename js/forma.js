/* La forma del papel y cómo se mueve. Solo cuentas: ni pinta ni toca la página.
   La usan js/hoja.js y js/pincel.js, que pinta la hoja en un hilo aparte cuando no hay gráfica.
   Medidas: x va del lomo hacia fuera e y de arriba abajo, igual en las dos páginas; lado es 1 en la derecha y -1 en la izquierda.
   Se agarra un punto del borde (g) y se lleva a otro sitio (q). El papel no se arruga: se enrolla alrededor de un rodillo invisible,
   perpendicular al camino. Hasta el rodillo está plano, luego se dobla a lo largo de w y lo que sobra sigue recto. */
(function(raiz){
'use strict';
var PI = Math.PI, NP = 48, CON = .55, CAMARA = 2100, W = 600, H = 770, movil = false;      /* CON: cuánto se concentra la curva en el centro del doblez. CAMARA: a qué distancia está el ojo */
function lim(x){ return Math.max(0, Math.min(1, x)); }
function suave(a, b, x){ x = lim((x - a) / (b - a)); return x * x * (3 - 2 * x); }
function mide(w, h, m){ W = w; H = h; movil = m; }

function perfila(h, w, fi){                     /* X, Z y el ángulo a lo largo del doblez */
  var t = h.perfil, x = 0, z = 0, c0 = 1, s0 = 0, d = w / NP;
  for (var k = 1; k <= NP; k++) { var q = k / NP, f = fi * (q - CON * Math.sin(2 * PI * q) / (2 * PI)), c = Math.cos(f), s = Math.sin(f); x += (c + c0) / 2 * d; z += (s + s0) / 2 * d; c0 = c; s0 = s; t[k * 3] = x; t[k * 3 + 1] = z; t[k * 3 + 2] = f; }
  h.xw = x; h.zw = z;
}
function dobla(h){
  var g = h.g, q = h.q, dx = g[0] - q[0], dy = g[1] - q[1], l = Math.max(.001, Math.hypot(dx, dy)), nx = dx / l, ny = dy / l, t = Math.min(1, l / (2 * W)), P = h.perfil, s = 0, fi = PI;
  var tope = Math.max(.5, nx * g[0] + Math.min(ny * g[1], ny * (g[1] - H)));                              /* la hoja no se despega del lomo: si va justa, el rollo se aprieta */
  var w = Math.max(.5, Math.min(Math.max(8, 2 * tope - l), h.rollo * W * Math.pow(Math.sin(PI * Math.min(.99999, t)), .8))), cae = 1.35 * (1 - suave(.30, .93, t));     /* cae: a qué altura va el borde, comparada con la del rollo */
  for (var v = 0; v < 3; v++) {
    perfila(h, w, fi); var corto = w - h.xw;
    if (l >= corto) s = w + (l - corto) / Math.max(.2, 1 - Math.cos(fi));
    else for (var k = 1; k <= NP; k++) { var d1 = k / NP * w - P[k * 3]; if (d1 >= l) { var d0 = (k - 1) / NP * w - P[k * 3 - 3]; s = (k - 1 + (l - d0) / Math.max(1e-6, d1 - d0)) / NP * w; break; } }
    s = Math.min(s, tope); fi = PI + Math.max(-.45, Math.min(.45, h.zw * (1 - cae) / (Math.max(0, s - w) + 70)));
  }
  h.n = [nx, ny]; h.a = [g[0] - nx * s, g[1] - ny * s]; h.w = w; h.fi = fi; h.t = t;
  h.zg = s > w ? h.zw + (s - w) * Math.sin(fi) : P[Math.min(NP, Math.round(s / w * NP)) * 3 + 1];         /* a qué altura queda el punto agarrado */
}

function soltura(x){                            /* arranca suave, corre en medio y se posa despacio */
  var a = 0, b = 1, m = x; for (var i = 0; i < 16; i++) { m = (a + b) / 2; if (3 * (1 - m) * (1 - m) * m * .30 + 3 * (1 - m) * m * m * .36 + m * m * m < x) a = m; else b = m; }
  return 3 * (1 - m) * (1 - m) * m * .09 + 3 * (1 - m) * m * m + m * m * m;
}
function camino(h, t){                          /* por dónde lleva la esquina una mano que pasa la hoja: t de 0 (en su sitio) a 1 (al otro lado) */
  var l = 2 * W * t; h.q[0] = h.g[0] - l; h.q[1] = h.g[1] + (h.g[1] > H / 2 ? -1 : 1) * l * Math.tan(h.tuerce * Math.pow(1 - t, 1.6));
}
function hace(o){                               /* una hoja. o: lado, g (por dónde se coge), rollo y tuerce (cómo de gordo y de torcido va el rollo) */
  return { lado:o.lado, g:o.g || [W, H], q:(o.g || [W, H]).slice(), rollo:o.rollo || .64, tuerce:o.tuerce || .66, perfil:new Float32Array((NP + 1) * 3), paso:null };
}
/* El mando de una hoja que pasa sola. Se maneja como una animación del navegador, que es lo que espera js/libro.js.
   vuelta: en el móvil, la hoja que viene de fuera hace el camino al revés. anda: a quién se avisa de que hay algo que mover. */
function vuela(h, dura, vuelta, anda){
  var t = vuelta ? 1 : 0, tau = 0, dir = 1, ritmo = 1, mano = false, v = 0, dy = 0, m = { onfinish:null };
  function fin(){ h.paso = null; if (m.onfinish) m.onfinish(); }
  function pon(){ camino(h, t); h.q[1] += dy; }
  function solo(dt){ tau = lim(tau + dir * ritmo * dt * 1000 / dura); var k = soltura(tau); t = vuelta ? 1 - k : k; pon(); if (tau === (dir > 0 ? 1 : 0)) fin(); }
  function muelle(dt){                          /* al soltarla sigue con la velocidad que llevaba el dedo */
    var meta = dir > 0 !== !!vuelta ? 1 : 0, w = 10 * ritmo, e = Math.exp(-w * dt), d = t - meta, u = (v + w * d) * dt; t = meta + (d + u) * e; v = (v - w * u) * e; dy *= e;
    var ya = Math.abs(t - meta) < .002 && Math.abs(v) < .04 || t < 0 || t > 1; if (ya) { t = meta; dy = 0; } pon(); if (ya) fin(); }
  h.fin = fin;
  m.play = function(){ h.paso = mano ? muelle : solo; anda(); };
  m.pause = m.cancel = function(){ h.paso = null; };
  m.reverse = function(){ dir = -dir; m.play(); };
  m.updatePlaybackRate = function(r){ ritmo = r; };
  m.finish = function(){ h.paso = null; t = dir > 0 !== !!vuelta ? 1 : 0; dy = 0; pon(); anda(); };
  m.lleva = function(x, y, dt){                 /* x: dónde está el dedo, medido como la página; y: cuánto ha subido o bajado */
    var c = W / 2, a = t; mano = true; h.paso = null; t = lim((W - c - (x - c) * (1 - (h.zg || 0) / CAMARA)) / (2 * W)); dy = y; if (dt > 0) v = v * .5 + (t - a) / dt * 500; pon(); anda(); return t; };
  m.para = function(){ v = 0; };
  pon(); m.play(); return m;
}
raiz.Forma = { NP:NP, CON:CON, CAMARA:CAMARA, lim:lim, suave:suave, mide:mide, perfila:perfila, dobla:dobla, soltura:soltura, camino:camino, hace:hace, vuela:vuela };
})(self);
