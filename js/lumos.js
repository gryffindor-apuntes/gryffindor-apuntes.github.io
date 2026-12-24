/* La entrada: la página empieza a oscuras y se enciende con un Lumos Maxima. Aquí va también la música de fondo.
   Todo sigue el reloj de la canción, así que la luz cae siempre con la voz aunque el equipo vaya lento. */
(function(){
'use strict';
/* momentos de audio/fondo.mp3, en segundos */
var VOZ = 1.95, CHISPA = 3.2, ESTALLA = 6.75, FIN = 9.4, VUELTA = 12.35;   /* al terminar vuelve a VUELTA: el hechizo solo se oye una vez */
var PUNTA = [.004, 0.003];                        /* dónde está la punta de la varita dentro del dibujo de la mano */

var $ = function(id){ return document.getElementById(id); }, raiz = document.documentElement, noche = $('noche'), app = document.querySelector('.app'), boton = $('musica');
function lee(a, k){ try { return a().getItem(k); } catch (e) { return null; } }
function apunta(a, k, v){ try { a().setItem(k, v); } catch (e) {} }
var local = function(){ return localStorage; }, sesion = function(){ return sessionStorage; };

/* ---------- Música ---------- */
var quiere = lee(local, 'cuaderno-musica') !== 'no', musica = new Audio(), cargada = false;
musica.preload = 'auto';
function carga(){ if (!cargada) { cargada = true; musica.src = 'audio/fondo.mp3?v=4'; } }
function rotula(){ var si = !musica.paused; boton.setAttribute('aria-pressed', si); boton.title = si ? 'Quitar la música' : 'Poner la música'; }
function suena(desde){ carga(); if (desde !== undefined) musica.currentTime = desde; return musica.play(); }
musica.addEventListener('play', rotula);
musica.addEventListener('pause', function(){ if (!musica.ended) rotula(); });
musica.addEventListener('ended', function(){ musica.currentTime = VUELTA; musica.play().catch(rotula); });
musica.addEventListener('error', rotula);
boton.addEventListener('click', function(){
  quiere = musica.paused; apunta(local, 'cuaderno-musica', quiere ? 'si' : 'no');
  if (!quiere) musica.pause(); else suena(musica.currentTime > VUELTA ? undefined : VUELTA).catch(rotula);
});
addEventListener('pagehide', function(){ if (cargada) apunta(sesion, 'cuaderno-segundo', musica.currentTime.toFixed(1)); });
if (matchMedia('(pointer:coarse)').matches) document.addEventListener('visibilitychange', function(){   /* en el móvil, al salir de la página se calla */
  if (document.hidden) musica.pause(); else if (quiere && cargada && !activa) musica.play().catch(rotula);
});
function sigue(){                               /* sin entrada (al recargar una hoja): la música continúa donde iba, o con el primer toque si el navegador no deja antes */
  if (!quiere) return;
  var s = Math.max(VUELTA, +lee(sesion, 'cuaderno-segundo') || 0);
  suena(s).catch(function(){
    function toque(e){ if (e.target.closest && e.target.closest('#musica')) { quita(); return; } if (quiere) suena().then(quita, function(){}); }
    function quita(){ document.removeEventListener('click', toque, true); document.removeEventListener('keydown', toque, true); }
    document.addEventListener('click', toque, true); document.addEventListener('keydown', toque, true);
  });
}

/* ---------- La noche ---------- */
var activa = raiz.classList.contains('noche'), lienzo = noche.querySelector('canvas'), c = lienzo.getContext('2d'), mano = $('mano'), aviso = noche.querySelector('.toca'), destello = $('destello');
var animada = lee(local, 'cuaderno-animacion') !== 'no', fase = 'espera', sonido = false, t0 = 0, antes = 0, q = 1, w = 0, h = 0, lado = 0;
var x = 0, y = 0, mx = 0, my = 0, chispas = [], estallo = false, ensayos = 9, nube, brillo, razon = 1, cortinas = null;
function ligero(){ return raiz.classList.contains('ligero'); }          /* navegador sin gráfica (js/hoja.js): cada cosa que se funde con lo de debajo cuesta, así que las justas */

function mide(){
  q = Math.min(1, 1000 / Math.max(innerWidth, innerHeight)); w = lienzo.width = Math.round(innerWidth * q); h = lienzo.height = Math.round(innerHeight * q);
  lado = Math.min(innerWidth * .82, innerHeight * .66, 560); mano.style.width = lado + 'px';
}
function lamina(n, pinta){ var k = document.createElement('canvas'); k.width = k.height = n; pinta(k.getContext('2d'), n); return k; }
function bola(k, a, b, r, paradas){ var g = k.createRadialGradient(a, b, 0, a, b, r); paradas.forEach(function(p){ g.addColorStop(p[0], p[1]); }); k.fillStyle = g; k.fillRect(a - r, b - r, 2 * r, 2 * r); }
function tramo(t, a, b){ return Math.max(0, Math.min(1, (t - a) / (b - a))); }
function suave(p){ return p * p * (3 - 2 * p); }

function prepara(){
  nube = lamina(220, function(k, n){            /* luz con humo dentro, para que no parezca una bombilla */
    for (var i = 0; i < 60; i++) { var a = Math.random() * 6.283, d = Math.pow(Math.random(), .7) * n * .31; bola(k, n / 2 + Math.cos(a) * d, n / 2 + Math.sin(a) * d, n * (.06 + Math.random() * .12), [[0, 'rgba(255,226,166,' + (.13 * (1 - d / (n * .36))).toFixed(3) + ')'], [1, 'rgba(255,205,130,0)']]); }
  });
  brillo = lamina(32, function(k, n){ bola(k, n / 2, n / 2, n / 2, [[0, 'rgba(255,252,236,1)'], [.22, 'rgba(255,226,150,.9)'], [.5, 'rgba(255,170,70,.28)'], [1, 'rgba(255,140,40,0)']]); });
}
function lanza(n, fuerza){
  for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = fuerza * (.25 + Math.random()) * h; chispas.push({ x:x * q, y:y * q, u:Math.cos(a) * v, v:Math.sin(a) * v - fuerza * .3 * h, e:0, d:.6 + Math.random() * (fuerza > .3 ? 1.7 : 1), s:(2.500 + Math.random() * 6) * Math.max(q, .6) }); }
}
function dibuja(t, dt){
  var luz = suave(tramo(t, CHISPA, CHISPA + .55)), bum = 1 - Math.pow(1 - tramo(t, ESTALLA, ESTALLA + 1.5), 3), negro = 1 - suave(tramo(t, ESTALLA + .15, ESTALLA + 1.7));
  var tiembla = animada ? 1 + .045 * Math.sin(t * 9.1) + .03 * Math.sin(t * 23.7) : 1, corto = Math.min(w, h), px = x * q, py = y * q;
  var sube = tramo(t, ESTALLA, ESTALLA + .42), fogonazo = animada ? suave(sube) * Math.pow(1 - tramo(t, ESTALLA + .42, ESTALLA + 2.4), 1.8) : 0;
  c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(4,2,2,' + negro + ')'; c.fillRect(0, 0, w, h);
  if (luz) {
    var r = corto * .60 * luz * tiembla + bum * Math.hypot(w, h) * 1.4, a = .93 * luz + .07 * bum;
    c.globalCompositeOperation = 'destination-out';
    bola(c, px, py, r, [[0, 'rgba(0,0,0,' + a + ')'], [.3 + .3 * bum, 'rgba(0,0,0,' + a * (.74 + .26 * bum) + ')'], [.65 + .15 * bum, 'rgba(0,0,0,' + a * (.26 + .6 * bum) + ')'], [1, 'rgba(0,0,0,0)']]);
    c.globalCompositeOperation = 'lighter';
    var f = Math.max(0, 1 - bum * 1.15), rh = corto * (.30 * luz * tiembla + .9 * bum);
    if (f) {
      bola(c, px, py, rh, [[0, 'rgba(255,248,228,' + .95 * f + ')'], [.07, 'rgba(255,240,200,' + .86 * f + ')'], [.17, 'rgba(255,214,136,' + .42 * f + ')'], [.42, 'rgba(255,176,82,' + .13 * f + ')'], [1, 'rgba(255,150,50,0)']]);
      c.globalAlpha = f * luz;
      for (var k = 0; k < 3; k++) { var z = rh * (.72 + .20 * k); c.save(); c.translate(px, py); c.rotate((k % 2 ? -1 : 1) * (t * (.5 + .22 * k) + k * 2)); c.drawImage(nube, -z / 2, -z / 2, z, z); c.restore(); }
      c.globalAlpha = 1;
    }
    if (fogonazo && ligero()) fogata(px, py, Math.max(w, h) * (.06 + 1.3 * Math.pow(sube, 1.6) + .5 * tramo(t, ESTALLA + .42, ESTALLA + 2.5)), fogonazo, Math.pow(1 - tramo(t, ESTALLA + .42, ESTALLA + 1.25), 1.5));
    else destello.style.opacity = fogonazo.toFixed(3); destello.firstChild.style.opacity = Math.pow(1 - tramo(t, ESTALLA + .42, ESTALLA + 1.25), 1.5).toFixed(3); destello.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + (Math.max(innerWidth, innerHeight) / 256 * (.06 + 1.3 * Math.pow(sube, 1.6) + .5 * tramo(t, ESTALLA + .42, ESTALLA + 2.5))).toFixed(3) + ')';   /* luz sumada a la página, no pintada encima */
    if (animada) {
      if (t < ESTALLA) { if (Math.random() < dt * 34) lanza(1, .13); } else if (!estallo) { estallo = true; if (t < ESTALLA + 1) lanza(130, .62); }
    }
    chispas = chispas.filter(function(p){ return (p.e += dt) < p.d; });
    chispas.forEach(function(p){ p.v += .16 * h * dt; p.u *= 1 - .9 * dt; p.v *= 1 - .9 * dt; p.x += p.u * dt; p.y += p.v * dt; var m = 1 - p.e / p.d, s = p.s * (1 + m); c.globalAlpha = m * (.6 + .4 * Math.sin(p.e * 31 + p.s)); c.drawImage(brillo, p.x - s, p.y - s, 2 * s, 2 * s); });
    c.globalAlpha = 1;
  }
}
function fogata(px, py, r, a, b){               /* el destello, pintado en el lienzo */
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = a; bola(c, px, py, r, [[0, '#ffdf9e'], [.26, '#ffc872'], [.46, '#f0a045'], [.66, 'rgba(206,112,34,.6)'], [.83, 'rgba(140,60,16,.24)'], [1, 'rgba(140,60,16,0)']]);
  c.globalAlpha = a * b; bola(c, px, py, r, [[0, '#fffdf6'], [.34, '#fff6de'], [.52, 'rgba(255,232,180,.8)'], [.72, 'rgba(255,210,130,.3)'], [1, 'rgba(255,210,130,0)']]); c.globalAlpha = 1; c.globalCompositeOperation = 'lighter';
}
function aligera(t){                            /* lo que se ahorra sin gráfica: debajo de lo negro no se pinta nada, y la mano se tiñe una sola vez, a oscuras y con luz */
  raiz.classList.toggle('negra', t < VOZ - .4);
  if (!cortinas) cortinas = [0, 1].map(function(){ var i = document.createElement('i'); i.className = 'cortina'; noche.insertBefore(i, mano); return i; });
  var r = t > ESTALLA - .05 ? 1e4 : t < CHISPA ? -1 : Math.min(innerWidth, innerHeight) * .66;               /* a los lados de la luz, dos cortinas negras: tapan de verdad, y así ahí tampoco se pinta */
  cortinas[0].style.transform = 'translate(' + Math.round(Math.min(0, x - r - innerWidth)) + 'px)'; cortinas[1].style.transform = 'translate(' + Math.round(Math.max(0, r < 0 ? 0 : x + r)) + 'px)';
  if (mano.tagName !== 'IMG' || !mano.complete || !mano.naturalWidth) return;
  var d = document.createElement('div'), an = Math.round(lado * (window.devicePixelRatio || 1)), al = Math.round(an * razon); d.id = 'mano'; d.className = mano.className; d.style.cssText = mano.style.cssText + ';height:' + lado * razon + 'px';
  ['saturate(.45) brightness(.34)', 'sepia(.28) saturate(1.25) brightness(.97)'].forEach(function(f){
    var k = document.createElement('canvas'), g = k.getContext('2d'); k.width = an; k.height = al; g.filter = f; g.drawImage(mano, 0, 0, an, al); g.filter = 'none'; g.globalCompositeOperation = 'destination-in';
    var m = g.createRadialGradient(0, 0, 0, 0, 0, Math.hypot(an, al)); m.addColorStop(.3, '#000'); m.addColorStop(.58, 'rgba(0,0,0,.8)'); m.addColorStop(.9, 'rgba(0,0,0,0)'); g.fillStyle = m; g.fillRect(0, 0, an, al); d.appendChild(k); });
  mano.replaceWith(d); mano = d;
}
function calienta(){                            /* un ensayo invisible: así la gráfica no da un tirón al encenderse la luz de verdad */
  var k = document.createElement('canvas'), C = c, W = w, H = h; k.width = k.height = 420; c = k.getContext('2d'); w = h = 420;
  dibuja(CHISPA + .4, .02); lanza(6, .1); dibuja(ESTALLA + .3, .02); c = C; w = W; h = H; chispas = []; estallo = false;
  destello.style.opacity = .004; destello.firstChild.style.opacity = ensayos % 3 / 2; c.globalCompositeOperation = 'source-over'; c.globalAlpha = .004; c.drawImage(k, 0, 0); c.globalAlpha = 1;
}
function mueve(dt){                             /* la varita va detrás del ratón o del dedo */
  var p = 1 - Math.exp(-dt * 13); x += (mx - x) * p; y += (my - y) * p;
  mano.style.transform = 'translate(' + (x - lado * PUNTA[0]).toFixed(1) + 'px,' + (y - lado * PUNTA[1] * razon).toFixed(1) + 'px)';
}
function reloj(n){
  var t = (n - t0) / 1000;
  if (sonido && !musica.paused && Math.abs(musica.currentTime - t) > .12) { t = musica.currentTime; t0 = n - t * 1000; }
  return t;
}
function cuadro(n){
  if (!activa) return;
  var dt = Math.min(.05, (n - antes) / 1000 || 0), t = fase === 'sigue' ? reloj(n) : 0; antes = n; mueve(dt);
  noche.classList.toggle('dice', t > VOZ && t < CHISPA + .35); noche.classList.toggle('luz', t > CHISPA); noche.classList.toggle('sale', t > ESTALLA);
  if (ligero()) { if (mano.classList.contains('ver')) aligera(t); ensayos = 0; }
  dibuja(t, dt); if (ensayos && mano.classList.contains('ver')) { ensayos--; calienta(); } else if (!t) destello.style.opacity = 0;
  if (t > ESTALLA + .7 && app.inert) { app.inert = false; noche.style.pointerEvents = 'none'; }
  if (t > FIN) quita(); else requestAnimationFrame(cuadro);
}
function quita(){ if (!activa) return; activa = false; app.inert = false; raiz.classList.remove('noche', 'negra'); noche.remove(); destello.remove(); removeEventListener('keydown', tecla, true); }

function rueda(con, desde){ if (fase === 'sigue') return; fase = 'sigue'; sonido = con; t0 = performance.now() - (con ? musica.currentTime : desde) * 1000; aviso.classList.remove('ver'); }
function enciende(){                            /* con el toque del visitante el navegador ya deja sonar */
  if (fase !== 'espera') return;
  if (!quiere) { rueda(false, VOZ - .9); return; }
  fase = 'cargando'; aviso.classList.remove('ver');
  var tarde = setTimeout(function(){ if (fase === 'cargando') rueda(false, VOZ - .9); }, 4000);   /* si la canción no llega, luz sin música y ya sonará después */
  suena(0).then(function(){ clearTimeout(tarde); if (fase === 'cargando') rueda(true); else musica.currentTime = VUELTA; }, function(){ clearTimeout(tarde); rueda(false, VOZ - .9); });
}
function salta(){                               /* con prisa: directo al estallido */
  var t = (performance.now() - t0) / 1000; if (fase !== 'sigue' || t < 1.2 || t > ESTALLA - .2) return;
  t0 = performance.now() - (ESTALLA - .06) * 1000; if (sonido) musica.currentTime = ESTALLA - .06;
}
function tecla(e){
  if (e.key === 'Tab' || e.ctrlKey || e.altKey || e.metaKey || /^F\d/.test(e.key)) return;
  if (app.inert === false) return;              /* ya hay luz: las teclas son del cuaderno */
  e.stopPropagation(); if (e.key === 'Enter' || e.key === ' ') { if (e.target.closest && e.target.closest('#callado')) return; e.preventDefault(); }
  if (e.repeat) return;
  if (fase === 'espera') enciende(); else salta();
}
function empieza(){
  apunta(sesion, 'cuaderno-dentro', '1');
  if (!activa) { sigue(); return; }
  prepara(); mide(); mx = x = innerWidth * (innerWidth > 700 ? .5 : .42); my = y = innerHeight * .40; app.inert = true;
  addEventListener('resize', function(){ if (activa) mide(); });
  noche.addEventListener('pointermove', function(e){ mx = e.clientX; my = e.clientY - (e.pointerType === 'mouse' ? 0 : 60); });
  noche.addEventListener('click', function(e){ if (e.target.id === 'callado') { quiere = false; apunta(local, 'cuaderno-musica', 'no'); if (window.Papel) Papel.estrena(false); } if (fase === 'espera') enciende(); else salta(); });
  addEventListener('keydown', tecla, true);
  mano.src = 'img/mano-lumos.webp'; mano.onload = function(){ razon = mano.naturalHeight / mano.naturalWidth; mano.classList.add('ver'); };
  requestAnimationFrame(cuadro);
  function prueba(){                            /* si el navegador deja sonar sin tocar nada, empieza sola */
    if (document.hidden) { document.addEventListener('visibilitychange', prueba, { once:true }); return; }
    if (!quiere) { setTimeout(enciende, 700); return; }
    fase = 'prueba';
    suena(0).then(function(){ rueda(true); }, function(){ fase = 'espera'; aviso.classList.add('ver'); });
  }
  prueba();
}
document.addEventListener('cuaderno-listo', empieza, { once:true });
rotula();
window.Lumos = { quita:quita, musica:musica, fase:function(){ return activa ? fase : 'fuera'; } };
})();
