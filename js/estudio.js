/* Sala de estudio: examen, tarjetas, varita y puntos. No se descarga hasta que se abre por primera vez (js/menu.js).
   Las preguntas están en js/preguntas.js y los gestos de varita, aquí abajo, en GESTOS. */
(function(){
'use strict';
var C = window.Cuaderno, d = null, cuerpo, sala = null, fin = null, LEC = [], conf = {};
CUADERNO.forEach(function(a){ a.lecciones.forEach(function(l){ LEC.push({ id:C.idLec(a, l), a:a, l:l }); }); });
try { conf = JSON.parse(localStorage.getItem('cuaderno-estudio')) || {}; } catch (e) {}
function apunta(){ try { localStorage.setItem('cuaderno-estudio', JSON.stringify(conf)); } catch (e) {} }
function lec(id){ return LEC.find(function(x){ return x.id === id; }); }
function tema(id, titulo){ var i = lec(id).l.temas.findIndex(function(t){ return t.t === titulo; }); return id + (i < 0 ? '' : '-' + (i + 1)); }
function baraja(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pon(html){ cuerpo.innerHTML = html; cuerpo.scrollTop = 0; }
function uno(s){ return cuerpo.querySelector(s); }
function todos(s){ return Array.prototype.slice.call(cuerpo.querySelectorAll(s)); }
function numero(v){ return v.toFixed(1).replace('.0', '').replace('.', ','); }
function anima(n, fr, op){ if (!C.anima()) return null; return n.animate(fr, op); }
var RUBI = '<i class="rubi" aria-hidden="true"></i>';

/* ====================== La sala ====================== */
var SALAS = { examen:['Examen', examen], tarjetas:['Tarjetas', tarjetas], varita:['Varita', varita], puntos:['Puntos', puntos] };
function monta(){
  d = document.createElement('dialog'); d.id = 'd-estudio'; d.setAttribute('aria-labelledby', 'est-t');
  d.innerHTML = '<header><h2 id="est-t">Sala de estudio</h2><button type="button" class="est-p" aria-label="Ver los puntos">' + RUBI + '<b></b></button><button type="button" class="est-x">Cerrar</button></header><nav role="tablist">' +
    Object.keys(SALAS).map(function(k){ return '<button type="button" role="tab" data-sala="' + k + '">' + SALAS[k][0] + '</button>'; }).join('') + '</nav><div class="est-c" role="tabpanel" tabindex="-1" autofocus></div>';
  document.body.appendChild(d); cuerpo = d.querySelector('.est-c');
  d.querySelector('.est-x').onclick = function(){ d.close(); };
  d.querySelector('.est-p').onclick = function(){ entra('puntos'); };
  d.querySelector('nav').onclick = function(e){ var b = e.target.closest('[data-sala]'); if (b) entra(b.dataset.sala); };
  d.addEventListener('close', function(){ if (fin) { fin(); fin = null; } });
  d.addEventListener('keydown', function(e){
    if (e.ctrlKey || e.metaKey || e.altKey || sala !== 'examen') return;
    var ops = todos('.ex-ops button'), k = '1234'.indexOf(e.key) > -1 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase()); if (e.key.length === 1 && k > -1 && ops[k]) ops[k].click();
  });
  marcador();
}
function marcador(n){ var b = d.querySelector('.est-p b'); b.textContent = Puntos.total(); if (n) anima(b.parentNode, [{ scale:'1' }, { scale:'1.18' }, { scale:'1' }], { duration:420, delay:350 }); }
document.addEventListener('cuaderno-puntos', function(e){ if (d) marcador(e.detail.n); });
function entra(s){
  if (fin) { fin(); fin = null; } sala = s; cuerpo.className = 'est-c sala-' + s;
  d.querySelectorAll('[role=tab]').forEach(function(b){ var on = b.dataset.sala === s; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  SALAS[s][1]();
}
function abre(s){ if (!d) monta(); if (!d.open) d.showModal(); entra(s || sala || 'examen'); }

/* ====================== Examen ====================== */
var ex = null, TIMO = [[9, 'Extraordinario', 'E'], [7, 'Supera las expectativas', 'S'], [5, 'Aceptable', 'A'], [3.5, 'Insatisfactorio', 'I'], [1.5, 'Desastroso', 'D'], [0, 'Trol', 'T']];
function examen(){ if (!ex) prepara(); else if (ex.i < ex.lista.length) pregunta(); else resultado(true); }
function prepara(){
  var h = C.hojas()[C.pos()], act = h.l && h.a ? C.idLec(h.a, h.l) : '', hay = function(id){ return !!PREGUNTAS[id]; }, van = hay(act) ? [act] : conf.lec && conf.lec.some(hay) ? conf.lec : LEC.map(function(x){ return x.id; }), cu = conf.n === undefined ? 10 : conf.n;
  pon('<div class="ex-in"><div class="ex-dib">' + dib('examen', 230) + '</div><form><p>Elige de qué lecciones te examinas. Al final tendrás tu nota.</p>' +
    CUADERNO.map(function(a){ return '<fieldset class="a-' + a.id + '"><legend>' + a.corto + '</legend>' + a.lecciones.filter(function(l){ return hay(C.idLec(a, l)); }).map(function(l){ var id = C.idLec(a, l); return '<label title="' + l.titulo + '"><input type="checkbox" name="lec" value="' + id + '"' + (van.indexOf(id) > -1 ? ' checked' : '') + ' aria-label="' + a.corto + ', lección ' + l.n + ': ' + l.titulo + '"><span><i>Lección </i>' + l.n + '</span></label>'; }).join('') + '</fieldset>'; }).join('') +
    '<p class="ex-todas"><button type="button" class="enlace" data-v="1">Todas</button><button type="button" class="enlace" data-v="">Ninguna</button></p>' +
    '<fieldset class="ex-num"><legend>Preguntas</legend>' + [5, 10, 20, 0].map(function(n){ return '<label><input type="radio" name="n" value="' + n + '"' + (n === cu ? ' checked' : '') + '><span>' + (n || 'Todas') + '</span></label>'; }).join('') + '</fieldset>' +
    '<p class="ex-ir"><button type="submit" class="boton">Empezar el examen</button><span class="ex-hay" aria-live="polite"></span></p></form></div>');
  var f = uno('form');
  function elegidas(){ return todos('[name=lec]:checked').map(function(i){ return i.value; }); }
  function cuenta(){ var n = elegidas().reduce(function(s, id){ return s + PREGUNTAS[id].length; }, 0), q = +f.n.value; uno('.ex-hay').textContent = !n ? 'Elige al menos una lección.' : q && q <= n ? '' : 'Serán ' + n + ' preguntas.'; uno('.ex-ir .boton').disabled = !n; }
  f.onchange = cuenta; cuenta();
  uno('.ex-todas').onclick = function(e){ var b = e.target.closest('[data-v]'); if (!b) return; todos('[name=lec]').forEach(function(i){ i.checked = !!b.dataset.v; }); cuenta(); };
  f.onsubmit = function(e){ e.preventDefault(); conf.lec = elegidas(); conf.n = +f.n.value; apunta(); empieza(saca(conf.lec, conf.n || 1e4)); };
}
function saca(ids, n){                          /* de todas las lecciones por igual, y luego se barajan */
  var m = baraja(ids).map(function(id){ return baraja(PREGUNTAS[id].map(function(p, i){ return { id:id, n:i, p:p }; })); }), r = [];
  while (r.length < n && m.length) m = m.filter(function(q){ if (r.length < n) r.push(q.pop()); return q.length; });
  return baraja(r);
}
function empieza(lista){ ex = { lista:lista.map(function(q){ return { id:q.id, n:q.n, p:q.p, ops:baraja([q.p[2]].concat(q.p[3])), r:null }; }), i:0, puntos:0 }; pregunta(); }
function pregunta(){
  var q = ex.lista[ex.i], x = lec(q.id), ult = ex.i === ex.lista.length - 1;
  pon('<div class="ex-q a-' + x.a.id + '"><p class="ex-cab"><b>' + x.a.corto + ' · Lección ' + x.l.n + '</b><span>Pregunta ' + (ex.i + 1) + ' de ' + ex.lista.length + '</span></p><div class="ex-barra" aria-hidden="true">' +
    ex.lista.map(function(o, k){ return '<i class="' + (o.r === null ? k === ex.i ? 'va' : '' : o.r === o.p[2] ? 'si' : 'no') + '"></i>'; }).join('') + '</div><h3 tabindex="-1">' + q.p[1] + '</h3><ol class="ex-ops">' +
    q.ops.map(function(o, k){ return '<li><button type="button"><b>' + 'abcd'[k] + '</b><span>' + o + '</span></button></li>'; }).join('') + '</ol><div class="ex-pie" aria-live="polite"></div></div>');
  todos('.ex-ops button').forEach(function(b, k){ b.onclick = function(){ if (q.r === null) { q.r = q.ops[k]; corrige(b); } }; });
  anima(uno('.ex-q'), [{ opacity:0, translate:'26px' }, { opacity:1, translate:'0px' }], { duration:260, easing:'ease-out' });
  if (q.r !== null) corrige(); else uno('h3').focus({ preventScroll:true });
  function corrige(b){
    var bien = q.r === q.p[2];
    todos('.ex-ops button').forEach(function(n, k){ n.disabled = true; n.classList.add(q.ops[k] === q.p[2] ? 'si' : q.ops[k] === q.r ? 'no' : 'gris'); });
    var i = todos('.ex-barra i')[ex.i]; i.className = bien ? 'si' : 'no';
    if (b && bien) { ex.puntos += Puntos.suma('e:' + q.id + ':' + q.n, 5, b); anima(b, [{ scale:'1' }, { scale:'1.03' }, { scale:'1' }], { duration:300 }); }
    if (b && !bien) anima(b, [{ translate:'0px' }, { translate:'-7px' }, { translate:'6px' }, { translate:'-3px' }, { translate:'0px' }], { duration:320 });
    var p = uno('.ex-pie'); p.innerHTML = '<p><b>' + (bien ? '¡Correcto!' : 'No era esa.') + '</b> ' + q.p[4] + ' <a href="#' + tema(q.id, q.p[0]) + '">Ver en los apuntes</a></p><button type="button" class="boton">' + (ult ? 'Ver la nota' : 'Siguiente') + '</button>';
    p.lastChild.onclick = function(){ ex.i++; if (ult) resultado(); else pregunta(); }; p.lastChild.focus({ preventScroll:true }); p.scrollIntoView({ block:'nearest', behavior:C.anima() ? 'smooth' : 'auto' });
  }
}
function resultado(ya){
  var n = ex.lista.length, mal = ex.lista.filter(function(q){ return q.r !== q.p[2]; }), v = Math.round((n - mal.length) / n * 100) / 10, t = TIMO.find(function(x){ return v >= x[0]; }); if (!ya) ex.pleno = !mal.length && n >= 10 && !Puntos.tiene('pleno');
  pon('<div class="ex-res"><div class="ex-nota"><b>' + numero(v) + '</b><small>sobre 10</small><span class="ex-timo t-' + t[2] + '"><i>' + t[2] + '</i>' + t[1] + '</span></div><div><p class="ex-sum">Has acertado <b>' + (n - mal.length) + ' de ' + n + '</b>.' +
    (ex.puntos ? ' Son <b>' + ex.puntos + ' puntos</b> para Gryffindor' + (ex.pleno ? ', y otros 20 por no fallar ninguna.' : '.') : n > mal.length ? ' Esos aciertos ya habían sumado puntos hoy.' : '') + '</p><p class="ex-bot">' + (mal.length ? '<button type="button" class="boton" data-q="mal">Repetir las falladas</button>' : '') + '<button type="button" class="boton' + (mal.length ? ' claro' : '') + '" data-q="otro">Hacer otro examen</button></p></div>' +
    (mal.length ? '<div class="ex-mal"><h3>Para repasar</h3><ul>' + mal.map(function(q){ return '<li class="a-' + lec(q.id).a.id + '"><p>' + q.p[1] + '</p><p><b>' + q.p[2] + '</b> <a href="#' + tema(q.id, q.p[0]) + '">Ver en los apuntes</a></p></li>'; }).join('') + '</ul></div>' : '<p class="ex-pleno">Ni un solo fallo: hoy hay fiesta en la sala común.</p>') + '</div>');
  if (ex.pleno && !ya) Puntos.suma('pleno', 20, uno('.ex-nota'));
  if (!ya) { anima(uno('.ex-nota b'), [{ opacity:0, scale:'.7' }, { opacity:1, scale:'1' }], { duration:350, easing:'ease-out' }); anima(uno('.ex-timo'), [{ opacity:0, scale:'2.4', rotate:'-16deg' }, { opacity:1, scale:'.94', rotate:'-6deg', offset:.7 }, { opacity:1, scale:'1', rotate:'-6deg' }], { duration:520, delay:450, easing:'cubic-bezier(.5,0,.8,.6)', fill:'backwards' }); }
  uno('.ex-bot').onclick = function(e){ var b = e.target.closest('[data-q]'); if (!b) return; if (b.dataset.q === 'mal') empieza(baraja(mal)); else { ex = null; prepara(); } };
}

/* ====================== Tarjetas de hechizos ====================== */
var mazo = null;
function tarjetas(){
  if (!mazo) mazo = { al:!!conf.al, cola:baraja(HECHIZOS), hechas:0, primera:0, otra:{} };
  pon('<div class="ta"><p class="ta-modo"><label><input type="radio" name="al" value=""' + (mazo.al ? '' : ' checked') + '><span>Del nombre al efecto</span></label><label><input type="radio" name="al" value="1"' + (mazo.al ? ' checked' : '') + '><span>Del efecto al nombre</span></label></p>' +
    '<div class="ta-mesa"><div class="ta-mazo">' + dib('cartas-hechizo', 200) + '</div><button type="button" class="carta"><span class="cara a"></span><span class="cara b"></span></button><div class="ta-hechas" aria-hidden="true"></div></div><p class="ta-pie" aria-live="polite"></p></div>');
  todos('[name=al]').forEach(function(r){ r.onchange = function(){ conf.al = mazo.al = !!r.value; apunta(); mazo = { al:mazo.al, cola:baraja(HECHIZOS), hechas:0, primera:0, otra:{} }; reparte(); }; });
  var carta = uno('.carta'), a = uno('.cara.a'), b = uno('.cara.b'), vuelta = 0, suelta = true, x;
  fin = function(){ suelta = true; };
  function rubis(){ uno('.ta-hechas').innerHTML = HECHIZOS.map(function(_, i){ return '<i class="rubi' + (i < mazo.hechas ? '' : ' no') + '"></i>'; }).join(''); }
  function frente(){ return '<span class="ta-que">' + (mazo.al ? '¿Qué hechizo es?' : '¿Para qué sirve?') + '</span><span class="' + (mazo.al ? 'ta-efecto' : 'ta-nombre') + '">' + (mazo.al ? x[1] : x[0]) + '</span><span class="ta-gira">Dilo en voz alta y gírala</span>'; }
  function dorso(){ var g = GESTOS[x[0]]; return (g ? g.i : '') + '<span class="ta-nombre">' + x[0] + '</span><span class="ta-efecto">' + x[1] + '</span>'; }
  function gira(fr){ vuelta += 180; carta.style.transform = 'rotateY(' + vuelta + 'deg)'; if (!C.anima()) return Promise.resolve(); return carta.animate(fr || [{ transform:'rotateY(' + (vuelta - 180) + 'deg)' }, { transform:'rotateY(' + (vuelta - 90) + 'deg) scale(1.06)', offset:.5 }, { transform:'rotateY(' + vuelta + 'deg)' }], { duration:fr ? 620 : 460, easing:'cubic-bezier(.4,0,.2,1)' }).finished.catch(function(){}); }
  function cara(v){ return v / 180 % 2 ? b : a; }          /* la que queda a la vista con ese giro */
  function reparte(){
    rubis(); var p = uno('.ta-pie');
    if (!mazo.cola.length) {
      carta.hidden = true; p.innerHTML = '<span>Has repasado los ' + HECHIZOS.length + ' hechizos, ' + mazo.primera + ' a la primera.</span> <button type="button" class="boton">Barajar otra vez</button>';
      p.lastChild.onclick = function(){ mazo = { al:mazo.al, cola:baraja(HECHIZOS), hechas:0, primera:0, otra:{} }; reparte(); }; return;
    }
    x = mazo.cola[0]; carta.hidden = false; carta.disabled = false; suelta = false; vuelta = 0; a.innerHTML = '<img src="img/carta.webp" alt="">'; a.className = 'cara a lomo-c'; b.className = 'cara b'; b.innerHTML = frente(); p.innerHTML = '<span>Quedan ' + mazo.cola.length + '</span>';
    var m = uno('.ta-mazo').getBoundingClientRect(), c = carta.getBoundingClientRect(), dx = m.left + m.width / 2 - c.left - c.width / 2, dy = m.top + m.height / 2 - c.top - c.height / 2;
    carta.setAttribute('aria-label', (mazo.al ? x[1] : x[0]) + '. Girar la carta');
    gira([{ transform:'translate(' + dx + 'px,' + dy + 'px) scale(.5) rotateY(0deg)', opacity:0 }, { transform:'translate(' + dx * .7 + 'px,' + dy * .7 + 'px) scale(.62) rotateY(10deg)', opacity:1, offset:.2 }, { transform:'rotateY(180deg)', opacity:1 }]);
  }
  carta.onclick = function(){
    if (suelta) return; suelta = true; var c = cara(vuelta + 180); c.className = 'cara ' + (c === a ? 'a' : 'b') + ' resuelta'; c.innerHTML = dorso(); carta.disabled = true;
    gira().then(function(){ if (!carta.isConnected) return; var im = c.querySelector('img'), m = im && /dib\/([\w-]+)\.webp/.exec(im.src); if (m && window.VIDA && VIDA[m[1]] && C.anima()) { var v = Vivo.capa(m[1], im.clientWidth, im.clientHeight); v.style.left = im.offsetLeft + 'px'; v.style.top = im.offsetTop + 'px'; c.appendChild(v); } });
    var p = uno('.ta-pie'); p.innerHTML = '<button type="button" class="boton claro">Otra vez</button><button type="button" class="boton">La sabía</button><a href="#' + tema(x[2], x[3]) + '">Ver en los apuntes</a>';
    p.children[0].onclick = function(){ va(false); }; p.children[1].onclick = function(){ va(true, p.children[1]); }; p.children[1].focus({ preventScroll:true });
  };
  function va(bien, de){
    mazo.cola.shift(); uno('.ta-pie').querySelectorAll('button').forEach(function(n){ n.disabled = true; });
    if (bien) { Puntos.suma('t:' + x[0] + (mazo.al ? ':al' : ''), 2, de); mazo.hechas++; if (!mazo.otra[x[0]]) mazo.primera++; } else { mazo.otra[x[0]] = 1; mazo.cola.splice(Math.min(3, mazo.cola.length), 0, x); }
    var n = anima(carta, [{ transform:'rotateY(' + vuelta + 'deg)', opacity:1 }, { transform:'translate(' + (bien ? 190 : -190) + 'px,' + (bien ? -30 : 20) + 'px) rotate(' + (bien ? 9 : -9) + 'deg) scale(.7) rotateY(' + vuelta + 'deg)', opacity:0 }], { duration:300, easing:'ease-in' });
    if (n) n.onfinish = reparte; else reparte();
  }
  reparte();
}

/* ====================== Varita ====================== */
/* d: el gesto, en un cuadro de 400 × 300, desde donde empieza · i: dibujo que se enciende al hacerlo bien · clase: el movimiento viene en los apuntes.
   Los que no lo traen llevan uno de práctica, y así se dice. */
var GESTOS = {
  'Wingardium Leviosa':{ d:'M88 108C112 224 236 226 288 88L306 214', c:'#f4e3b0', i:dib('pluma-vuela', 190), clase:true, t:'Agitar y golpear: una curva amplia y un toque seco hacia abajo. Se mueve la muñeca, no el brazo.' },
  'Levioso':{ d:'M176 254L176 116C176 48 262 48 262 110C262 150 220 156 214 126', c:'#ffd27a', i:dib('silla-flota', 190), t:'Un trazo hacia arriba y un gancho al final, que deja el objetivo fijo en el aire.' },
  'Lumos':{ d:'M108 244C196 206 270 154 270 102C270 44 130 44 130 102C130 154 204 206 292 244', c:'#ffd98a', i:dib('lumos', 170), t:'Un lazo: subir, dar la vuelta arriba y bajar, como la llama de una vela.' },
  'Nox':{ d:'M292 244C204 206 130 154 130 102C130 44 270 44 270 102C270 154 196 206 108 244', c:'#9fb2f0', i:dib('nox', 170), t:'El lazo de Lumos, empezando por el final: deshace lo que aquel hizo.' },
  'Flipendo':{ d:'M200 246L96 78L200 246L304 78', c:'#7cc0ff', i:dib('flipendo', 200), clase:true, t:'Una uve: desde abajo, en diagonal hacia la izquierda y después hacia la derecha.' },
  'Arresto Momentum':{ d:'M84 238L128 82L200 196L272 82L316 238', c:'#ffcf6b', i:dib('arresto', 160), t:'Una eme sin prisa: sube, baja, vuelve a subir y termina abajo.' },
  'Verdimillius':{ d:'M96 240L236 214L150 138L306 74', c:'#6fe08a', i:dib('verdimillius', 200), t:'Un zigzag hacia arriba, como una chispa que salta.' },
  'Lumos Solem':{ d:'M200 250C74 250 74 58 200 58C326 58 326 250 200 250', c:'#ffc04d', i:dib('solem', 190), cerrado:true, t:'Un círculo completo, como el Sol, en el sentido de las agujas del reloj.' },
  'Aguamenti':{ d:'M62 172C100 66 150 66 200 152S300 238 338 130', c:'#8fd3ff', i:dib('aguamenti', 190), t:'Una ola de izquierda a derecha: sube, baja y vuelve a subir.' },
  'Severing Charm':{ d:'M308 62L92 240', c:'#ffe08a', i:dib('corte-varita', 200), t:'Un corte recto en diagonal, limpio y sin parar a la mitad.' }
};
var N = 48, hechos = {}, cual = 0, modelos = {};
function lejos(a, b){ return Math.hypot(a[0] - b[0], a[1] - b[1]); }
function remuestrea(p, n){                      /* n puntos repartidos por igual a lo largo del trazo */
  var D = [0], i, k = 0, r = []; for (i = 1; i < p.length; i++) D.push(D[i - 1] + lejos(p[i], p[i - 1]));
  for (i = 0; i < n; i++) { var s = D[D.length - 1] * i / (n - 1); while (k < p.length - 2 && D[k + 1] < s) k++; var t = D[k + 1] > D[k] ? Math.min(1, (s - D[k]) / (D[k + 1] - D[k])) : 0; r.push([p[k][0] + (p[k + 1][0] - p[k][0]) * t, p[k][1] + (p[k + 1][1] - p[k][1]) * t]); }
  return r;
}
function ajusta(r){                             /* centrado y a la misma escala: da igual el sitio y el tamaño */
  var xs = r.map(function(p){ return p[0]; }), ys = r.map(function(p){ return p[1]; }), x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), k = Math.max(x1 - x0, y1 - y0) || 1;
  return r.map(function(p){ return [(p[0] - (x0 + x1) / 2) / k, (p[1] - (y0 + y1) / 2) / k]; });
}
function modelo(n){
  if (modelos[n]) return modelos[n]; var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'), r = [], L; p.setAttribute('d', GESTOS[n].d); L = p.getTotalLength();
  for (var i = 0; i < 160; i++) { var q = p.getPointAtLength(L * i / 159); r.push([q.x, q.y]); } return modelos[n] = ajusta(remuestrea(r, N));
}
function difiere(a, b){                         /* lo que se separan dos trazos, dejando algo de margen en el ritmo; y en qué tercio se nota más */
  var s = 0, t = [0, 0, 0];
  for (var i = 0; i < N; i++) { var m = 9, n = 9; for (var j = Math.max(0, i - 3); j <= Math.min(N - 1, i + 3); j++) { m = Math.min(m, lejos(a[i], b[j])); n = Math.min(n, lejos(b[i], a[j])); } s += (m + n) / 2; t[Math.floor(i * 3 / N)] += m + n; }
  return { d:s / N, peor:t.indexOf(Math.max.apply(0, t)) };
}
function juzga(trazo, n){
  var u = ajusta(remuestrea(trazo, N)), m = modelo(n), r = difiere(u, m);
  if (GESTOS[n].cerrado) for (var k = 4; k < N; k += 4) { var w = difiere(u.slice(k).concat(u.slice(0, k)), m); if (w.d < r.d) r = w; }
  r.reves = difiere(u.slice().reverse(), m).d; return r;
}
function varita(){
  var nombres = HECHIZOS.map(function(h){ return h[0]; }).filter(function(n){ return GESTOS[n]; });
  pon('<div class="va"><div class="va-lista" role="radiogroup" aria-label="Hechizos">' + nombres.map(function(n, i){ return '<button type="button" role="radio" data-i="' + i + '">' + n + '</button>'; }).join('') + '</div>' +
    '<div class="va-centro"><div class="pizarra"><svg viewBox="0 0 400 300" aria-hidden="true"><path class="guia"/><path class="punta"/><path class="brilla"/><g class="ini"><circle r="10"/><circle r="4"/></g></svg><canvas></canvas><img class="va-varita" src="img/varita-mano.webp" alt=""><p class="va-voz" aria-live="polite"></p></div>' +
    '<p class="va-mandos"><button type="button" class="enlace" data-m="ver">Ver el gesto otra vez</button><label class="va-guia"><input type="checkbox" checked><span>Guía</span></label></p></div><div class="va-ficha"></div></div>');
  var piz = uno('.pizarra'), lienzo = uno('canvas'), g = lienzo.getContext('2d'), palo = uno('.va-varita'), voz = uno('.va-voz'), svg = uno('svg'), guia = uno('.guia'), brilla = uno('.brilla'), punta = uno('.punta'), ini = uno('.ini'), casilla = uno('.va-guia input');
  var n, G, largo, W, H, K, trazos = [], abierto = null, chispas = [], estela = [], reloj = 0, antes = 0, demo = null, espera = 0, px, py, gx, gy, vivo = true;
  var ojo = new ResizeObserver(mide); ojo.observe(piz);
  fin = function(){ vivo = false; ojo.disconnect(); cancelAnimationFrame(reloj); clearTimeout(espera); };
  function mide(){ var r = piz.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; K = W / 400; lienzo.width = W * k; lienzo.height = H * k; g.setTransform(k, 0, 0, k, 0, 0); if (n && !abierto) reposa(true); }
  function mueve(){ palo.style.transform = 'translate(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px)'; }
  function reposa(ya){ var q = guia.getPointAtLength(0); gx = q.x * K; gy = q.y * K; if (ya || px === undefined) { px = gx; py = gy; mueve(); } }
  function elige(i){
    cual = (i + nombres.length) % nombres.length; n = nombres[cual]; G = GESTOS[n]; clearTimeout(espera); trazos = []; estela = []; voz.textContent = ''; piz.style.setProperty('--luz', G.c); piz.classList.remove('bien');
    todos('[data-i]').forEach(function(b, k){ b.setAttribute('aria-checked', k === cual); b.classList.toggle('hecho', !!hechos[nombres[k]]); }); var on = todos('[data-i]')[cual]; on.parentNode.scrollTo({ left:on.offsetLeft - on.parentNode.clientWidth / 2 + on.clientWidth / 2, behavior:C.anima() ? 'smooth' : 'auto' });
    [guia, brilla].forEach(function(p){ p.setAttribute('d', G.d); }); largo = guia.getTotalLength(); brilla.style.strokeDasharray = largo + ' ' + largo;
    var q = guia.getPointAtLength(0), z = guia.getPointAtLength(largo), y = guia.getPointAtLength(largo - 12), an = Math.atan2(z.y - y.y, z.x - y.x); ini.setAttribute('transform', 'translate(' + q.x + ' ' + q.y + ')');
    punta.setAttribute('d', [2.55, -2.55].map(function(v){ return 'M' + z.x + ' ' + z.y + 'l' + (Math.cos(an + v) * 17).toFixed(1) + ' ' + (Math.sin(an + v) * 17).toFixed(1); }).join(''));
    ficha(); reposa(); ensena();
  }
  function ficha(){
    var h = HECHIZOS.find(function(x){ return x[0] === n; }), f = uno('.va-ficha');
    f.innerHTML = '<div class="va-dib' + (hechos[n] ? ' luce' : '') + '">' + G.i + '</div><div><h3>' + n + '</h3><p class="va-ef">' + h[1] + '.</p><p>' + G.t + '</p>' + (G.clase ? '' : '<p class="va-mas">' + SELLO + ' En los apuntes no viene el movimiento: este es uno para practicar.</p>') + '<p><a href="#' + tema(h[2], h[3]) + '">Ver en los apuntes</a></p></div>';
    if (hechos[n]) enciende();
  }
  function enciende(){ var c = uno('.va-dib'), im = c.querySelector('img'), m = /dib\/([\w-]+)\.webp/.exec(im.src); c.classList.add('luce'); if (c.querySelector('.vivo') || !m || !window.VIDA || !VIDA[m[1]] || !C.anima()) return; var v = Vivo.capa(m[1], im.clientWidth, im.clientHeight); v.style.left = im.offsetLeft + 'px'; v.style.top = im.offsetTop + 'px'; c.appendChild(v); }
  function ensena(){                            /* la varita hace el gesto sola, una vez */
    if (!C.anima()) { demo = null; brilla.style.strokeDashoffset = largo; anda(); return; }
    demo = { t:-.45, dura:Math.max(1.1, largo / 430) }; anda();
  }
  function anda(){ if (!reloj && vivo) { antes = 0; reloj = requestAnimationFrame(cuadro); } }
  function salta(x, y, v, cu){ for (var i = 0; i < cu; i++) { var a = Math.random() * 6.283, s = v * (.3 + Math.random()); chispas.push({ x:x, y:y, u:Math.cos(a) * s, w:Math.sin(a) * s - v * .25, t:0, d:.45 + Math.random() * .7, r:1.6 + Math.random() * 3.4 }); } if (chispas.length > 260) chispas.splice(0, chispas.length - 260); }
  function cuadro(t){
    reloj = 0; if (!vivo) return; var dt = antes ? Math.min(.04, (t - antes) / 1000) : .016; antes = t;
    if (demo) {
      demo.t += dt; var k = Math.max(0, Math.min(1, demo.t / demo.dura)), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, q = guia.getPointAtLength(largo * e); brilla.style.opacity = 1; brilla.style.strokeDashoffset = largo * (1 - e); gx = q.x * K; gy = q.y * K; if (k > 0 && k < 1 && Math.random() < .5) salta(px, py, 26, 1);
      if (demo.t > demo.dura + .5) { demo = null; brilla.style.opacity = 0; reposa(); }
    }
    var s = 1 - Math.exp(-dt * (abierto ? 60 : demo && demo.t > 0 ? 30 : 9)); px += (gx - px) * s; py += (gy - py) * s; mueve();
    g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; g.lineCap = g.lineJoin = 'round';
    var ahora = t / 1000; if (!abierto && !espera) estela = estela.filter(function(p){ return ahora - p.t < 1.5; });
    if (estela.length > 1) [[13, .10], [6, .28], [2.4, .95]].forEach(function(c){ g.lineWidth = c[0]; g.strokeStyle = G.c; for (var i = 1; i < estela.length; i++) { var a = estela[i - 1], b = estela[i]; if (b.sube) continue; g.globalAlpha = c[1] * (abierto || espera ? 1 : Math.max(0, 1 - (ahora - b.t) / 1.5)); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } });
    chispas = chispas.filter(function(p){ p.t += dt; p.x += p.u * dt; p.y += p.w * dt; p.w += 150 * dt; p.u *= 1 - 1.2 * dt; return p.t < p.d; });
    g.fillStyle = G.c; chispas.forEach(function(p){ var l = 1 - p.t / p.d, r = p.r * (.5 + l); g.globalAlpha = l; g.beginPath(); g.moveTo(p.x, p.y - r * 1.7); g.quadraticCurveTo(p.x, p.y, p.x + r * 1.7, p.y); g.quadraticCurveTo(p.x, p.y, p.x, p.y + r * 1.7); g.quadraticCurveTo(p.x, p.y, p.x - r * 1.7, p.y); g.quadraticCurveTo(p.x, p.y, p.x, p.y - r * 1.7); g.fill(); });
    g.globalAlpha = 1;
    if (demo || abierto || estela.length || chispas.length || Math.abs(gx - px) + Math.abs(gy - py) > .5) reloj = requestAnimationFrame(cuadro);
  }
  function punto(e){ var r = piz.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function sigue(e){
    var l = abierto && e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; if (!l.length) l = [e];
    l.forEach(function(v){ var q = punto(v); gx = q[0]; gy = q[1]; if (!abierto) return; var u = abierto[abierto.length - 1]; if (lejos(u, q) < 2.5) return; abierto.push(q); estela.push({ x:q[0], y:q[1], t:performance.now() / 1000 }); if (Math.random() < .5) salta(q[0], q[1], 34, 1); }); anda();
  }
  piz.addEventListener('pointermove', function(e){ if (demo && !abierto || !e.isPrimary) return; if (abierto || e.pointerType === 'mouse') sigue(e); });
  piz.addEventListener('pointerleave', function(){ if (!abierto && !demo) { reposa(); anda(); } });
  piz.addEventListener('pointerdown', function(e){
    if (e.button || !e.isPrimary) return; e.preventDefault(); try { piz.setPointerCapture(e.pointerId); } catch (x) {}
    demo = null; brilla.style.opacity = 0; if (espera) { clearTimeout(espera); espera = 0; } else { trazos = []; estela = []; } voz.textContent = ''; piz.classList.remove('bien');
    var q = punto(e); px = gx = q[0]; py = gy = q[1]; abierto = [q]; trazos.push(abierto); estela.push({ x:q[0], y:q[1], t:performance.now() / 1000, sube:true }); salta(q[0], q[1], 60, 6); anda();
  });
  function levanta(e){
    if (!abierto || !e.isPrimary) return; if (e.type === 'pointerup') sigue(e); abierto = null; var todo = [].concat.apply([], trazos); if (e.pointerType !== 'mouse') reposa();
    if (todo.length < 6 || tam(todo) < W * .16) { if (todo.length > 1) di('Hazlo más grande.'); trazos = []; return; }
    var r = juzga(todo, n); if (r.d < .1) { veredicto(r); return; }
    espera = setTimeout(function(){ espera = 0; veredicto(r); }, trazos.length > 1 || G.d.split('L').length < 3 ? 60 : 650);      /* por si el gesto se hace en dos trazos */
  }
  piz.addEventListener('pointerup', levanta); piz.addEventListener('pointercancel', levanta);
  function tam(p){ var x = p.map(function(q){ return q[0]; }), y = p.map(function(q){ return q[1]; }); return Math.max(Math.max.apply(0, x) - Math.min.apply(0, x), Math.max.apply(0, y) - Math.min.apply(0, y)); }
  function di(t, mal){ voz.textContent = t; voz.className = 'va-voz' + (mal ? '' : ' ok'); anima(voz, [{ opacity:0, translate:'0 8px' }, { opacity:1, translate:'0 0' }], { duration:220 }); }
  function veredicto(r){
    trazos = []; anda();
    if (r.d < .125) {
      var primera = !hechos[n], v = Puntos.suma('v:' + n + (casilla.checked ? '' : ':sin'), casilla.checked ? 3 : 5, uno('.va-dib')); hechos[n] = true; piz.classList.add('bien'); enciende(); todos('[data-i]')[cual].classList.add('hecho');
      di(r.d < .07 ? '¡Perfecto!' : '¡Bien hecho!'); for (var i = 0; i < estela.length; i += 3) salta(estela[i].x, estela[i].y, 70, 2);
      if (n === 'Nox' || n === 'Lumos') Nox.cambia(n === 'Nox');              /* aquí los hechizos funcionan */
      if (primera && v && Object.keys(hechos).length === nombres.length) window.setTimeout(function(){ if (vivo) di('¡Los has lanzado todos!'); }, 1500);
    } else if ((n === 'Nox' || n === 'Lumos') && r.reves < .125) di('Ese es ' + (n === 'Nox' ? 'Lumos' : 'Nox') + '. Empieza por el otro lado.', true);
    else if (r.reves < .125) di('Va al revés: empieza por el punto.', true);
    else if (r.d < .2) di('Casi. Se ha torcido ' + ['al principio', 'a la mitad', 'al final'][r.peor] + '.', true);
    else { di('Así no ha salido nada. Mira el gesto otra vez.', true); clearTimeout(espera); espera = setTimeout(function(){ espera = 0; if (vivo && !abierto) ensena(); }, 900); }
  }
  uno('[data-m=ver]').onclick = function(){ voz.textContent = ''; estela = []; ensena(); };
  casilla.onchange = function(){ piz.classList.toggle('singuia', !casilla.checked); if (!casilla.checked) { demo = null; brilla.style.opacity = 0; reposa(); } };
  uno('.va-lista').onclick = function(e){ var b = e.target.closest('[data-i]'); if (b) elige(+b.dataset.i); };
  uno('.va-lista').onkeydown = function(e){ var s = { ArrowDown:1, ArrowRight:1, ArrowUp:-1, ArrowLeft:-1 }[e.key]; if (!s) return; e.preventDefault(); elige(cual + s); todos('[data-i]')[cual].focus(); };
  mide(); elige(cual);
  varita.estado = function(){ return { n:n, demo:!!demo, chispas:chispas.length, voz:voz.textContent, w:W, h:H }; };
}

/* ====================== Puntos y reloj de rubíes ====================== */
/* RELOJ: medidas sacadas del dibujo. m: media anchura del cristal por dentro cada 10 px, desde y0 */
var RELOJ = { w:486, h:998, cx:243, y0:190, cuello:479, fondo:800, r:12, ancho:190, alto:230, m:[97,108,120,126,132,136,139,140,142,142,142,142,141,138,136,132,128,122,117,109,101,92,83,71,59,46,32,20,13,13,13,22,34,47,60,72,85,94,103,110,118,124,129,133,137,139,141,142,142,142,142,141,140,138,135,131,127,120,113,105,97,87] };
function puntos(){
  var t = Puntos.total(), copas = Math.floor(t / Puntos.COPA), falta = Puntos.COPA - t % Puntos.COPA;
  pon('<div class="pu"><div class="pu-reloj"><canvas></canvas>' + dib('reloj-rubies', 330, 'Reloj de arena de Gryffindor, con rubíes en lugar de arena') + '</div><div class="pu-txt"><h3><b>' + t + '</b> ' + (t === 1 ? 'punto' : 'puntos') + ' para Gryffindor</h3><p>' + (t ? 'Faltan ' + falta + ' para ganar ' + (copas ? 'otra ' : 'la ') + 'Copa de las Casas.' : 'Cada rubí son 5 puntos. Con 100 rubíes se gana la Copa de las Casas.') + '</p>' +
    (copas ? '<div class="pu-copas" role="img" aria-label="' + copas + (copas === 1 ? ' copa ganada' : ' copas ganadas') + '">' + dib('copa-casas', 150) + (copas > 1 ? '<b>× ' + copas + '</b>' : '') + '</div>' : '') +
    '<table><tr><td>Acertar una pregunta del examen</td><td>5</td></tr><tr><td>Examen de 10 o más sin fallos</td><td>20</td></tr><tr><td>Hacer bien un gesto de varita</td><td>3</td></tr><tr><td>Hacerlo sin la guía</td><td>5</td></tr><tr><td>Saber una tarjeta o un repaso de las hojas</td><td>2</td></tr></table><p class="pu-nota">Cada acierto cuenta una vez al día. Los puntos se guardan solo en este navegador.</p><p class="pu-cero"><button type="button" class="enlace">Empezar de cero</button></p></div></div>');
  uno('.pu-cero').onclick = function(e){ var b = e.target.closest('button'); if (!b) return; if (b.dataset.si) { Puntos.borra(); entra('puntos'); } else if (b.dataset.no) entra('puntos'); else this.innerHTML = '¿Borrar los puntos y las copas? <button type="button" class="enlace" data-si="1">Sí, borrar</button> <button type="button" class="enlace" data-no="1">No</button>'; };
  reloj(t);
}
function reloj(t){
  var caja = uno('.pu-reloj'), lz = uno('canvas'), g = lz.getContext('2d'), R = RELOJ, im = caja.querySelector('img'), piedra = new Image(), por = Puntos.COPA / 100, vivo = true, id = 0, quieto = 0;
  if (!R.w) return; var k = Math.min(2, devicePixelRatio || 1) * im.clientWidth / R.w; lz.width = im.clientWidth * Math.min(2, devicePixelRatio || 1); lz.height = im.clientHeight * Math.min(2, devicePixelRatio || 1);
  var antes = Puntos.visto(), base = Math.floor(antes / Puntos.COPA) * Puntos.COPA; if (t - base >= 2 * Puntos.COPA) { base = Math.floor(t / Puntos.COPA) * Puntos.COPA; antes = Math.max(antes, base); }
  var abajo = Math.floor((antes - base) / por), quiere = Math.min(100, Math.floor((t - base) / por)), P = [], sem = 7, prox = .9; Puntos.visto(t);
  function az(){ sem = (sem * 16807) % 2147483647; return sem / 2147483647; }
  function media(y){ var v = (y - R.y0) / 10, i = Math.floor(v); if (v <= 0) return R.m[0]; if (i >= R.m.length - 1) return R.m[R.m.length - 1]; return R.m[i] + (R.m[i + 1] - R.m[i]) * (v - i); }
  for (var i = 0; i < 100; i++) { var en = i < abajo, r = R.r * (.88 + az() * .24); P.push({ x:R.cx + (az() - .5) * R.ancho, y:en ? R.fondo - 20 - az() * R.alto * .8 : R.cuello - 60 - az() * R.alto * .6, px:0, py:0, r:r, a:az() * 6.283, s:Math.floor(az() * 8), pasa:en, libre:0 }); }
  P.forEach(function(p){ p.px = p.x; p.py = p.y; });
  function paso(){
    for (var i = 0; i < P.length; i++) { var p = P[i], vx = (p.x - p.px) * .985, vy = (p.y - p.py) * .985, m = Math.hypot(vx, vy); if (m > 9) { vx *= 9 / m; vy *= 9 / m; } p.ox = p.px = p.x; p.oy = p.py = p.y; p.x += vx; p.y += vy + .22; if (p.libre) { p.x += (R.cx - p.x) * .16; if (p.y > R.cuello + 24) { p.pasa = true; p.libre = 0; } } }
    for (var v = 0; v < 5; v++) {
      for (i = 0; i < P.length; i++) { var a = P[i]; if (a.libre) continue; for (var j = i + 1; j < P.length; j++) { var b = P[j]; if (b.libre || a.pasa !== b.pasa) continue; var dx = b.x - a.x, dy = b.y - a.y, l = a.r + b.r - 1; if (Math.abs(dx) > l || Math.abs(dy) > l) continue; var q = Math.hypot(dx, dy); if (q < l && q > .001) { var e = (l - q) / q * .5; dx *= e; dy *= e; a.x -= dx; a.y -= dy; b.x += dx; b.y += dy; } } }
      for (i = 0; i < P.length; i++) pared(P[i]);
    }
    for (i = 0; i < P.length; i++) { p = P[i]; var mx = p.x - p.ox, my = p.y - p.oy, d2 = Math.abs(mx) + Math.abs(my); p.a += mx * .05; if (d2 < .12) { p.px = p.x; p.py = p.y; } else { p.px += mx * .25; } }
  }
  function pared(p){
    var w = media(p.y), pend = (media(p.y + 5) - media(p.y - 5)) / 10, n = Math.hypot(1, pend), s = p.x < R.cx ? -1 : 1, dist = (w - Math.abs(p.x - R.cx)) / n, r = p.libre ? 1 : p.r;
    if (dist < r) { var e = r - dist; p.x -= s * e / n; p.y += e * pend / n; }
    if (!p.libre && !p.pasa && p.y > R.cuello - 16) p.y = R.cuello - 16;
    if (p.pasa && p.y > R.fondo - p.r) p.y = R.fondo - p.r; if (p.y < R.y0 + p.r) p.y = R.y0 + p.r;
  }
  function pinta(){
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, lz.width, lz.height); var l = piedra.height;
    P.forEach(function(p){ var c = Math.cos(p.a) * k, s = Math.sin(p.a) * k, r = p.r * 1.12; g.setTransform(c, s, -s, c, p.x * k, p.y * k); g.drawImage(piedra, p.s * l, 0, l, l, -r, -r, r * 2, r * 2); });
  }
  function cae(){ var m = null; P.forEach(function(p){ if (!p.pasa && !p.libre && (!m || p.y > m.y)) m = p; }); if (m) m.libre = 1; return !!m; }
  function dentro(){ return P.filter(function(p){ return p.pasa || p.libre; }).length; }
  for (i = 0; i < 420; i++) paso();
  var ult = 0, resto = 0;
  function cuadro(ts){
    id = 0; if (!vivo) return; var dt = ult ? Math.min(.05, (ts - ult) / 1000) : .016; ult = ts; resto += dt; prox -= dt;
    if (prox <= 0 && dentro() < quiere) { cae(); prox = Math.max(.032, .1 - (quiere - dentro()) * .0012); quieto = 0; }
    var n = 0; while (resto > 1 / 90 && n < 4) { paso(); resto -= 1 / 90; n++; } if (n === 4) resto = 0; pinta(); quieto += dt;
    if (dentro() >= 100 && quieto > 1.6) { copa(); return; }
    if (dentro() < quiere || quieto < 2.2) id = requestAnimationFrame(cuadro);
  }
  function copa(){                              /* lleno: copa para la casa, se le da la vuelta y vuelta a empezar */
    var x = document.createElement('div'); x.className = 'pu-copa'; x.innerHTML = dib('copa-casas', 260) + '<p>¡La Copa de las Casas es para Gryffindor!</p>'; cuerpo.appendChild(x);
    anima(x, [{ opacity:0, scale:'.6' }, { opacity:1, scale:'1.06', offset:.6 }, { opacity:1, scale:'1' }], { duration:600, easing:'ease-out' });
    setTimeout(function(){ if (!vivo) return; var a = anima(x, [{ opacity:1 }, { opacity:0 }], { duration:300 }); function sigue(){ x.remove(); var v = anima(caja, [{ rotate:'0deg' }, { rotate:'180deg' }], { duration:900, easing:'cubic-bezier(.5,0,.3,1)' }); function otra(){ if (vivo) { fin(); fin = null; Puntos.visto(Math.min(t, base + Puntos.COPA)); entra('puntos'); } } if (v) v.onfinish = otra; else otra(); } if (a) a.onfinish = sigue; else sigue(); }, 2600);
  }
  fin = function(){ vivo = false; cancelAnimationFrame(id); };
  piedra.onload = function(){ if (!vivo) return; if (!C.anima()) { while (dentro() < quiere && cae()) for (i = 0; i < 12; i++) paso(); for (i = 0; i < 300; i++) paso(); pinta(); if (dentro() >= 100) copa(); } else id = requestAnimationFrame(cuadro); }; piedra.src = 'img/rubies.webp';
  reloj.estado = function(){ return { abajo:dentro(), quiere:quiere, y:P.map(function(p){ return Math.round(p.y); }) }; };
}
window.Estudio = { abre:abre, examen:function(){ return ex; }, juzga:juzga, gestos:GESTOS, varita:function(){ return varita.estado && varita.estado(); }, reloj:function(){ return reloj.estado && reloj.estado(); } };
})();
