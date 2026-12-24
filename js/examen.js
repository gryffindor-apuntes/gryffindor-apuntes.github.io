/* El examen. No se descarga hasta que se abre por primera vez (js/menu.js). Las preguntas están en js/preguntas.js. */
(function(){
'use strict';
var C = window.Cuaderno, d = null, cuerpo, ex = null, LEC = [], conf = {};
var TIMO = [[9, 'Extraordinario', 'E'], [7, 'Supera las expectativas', 'S'], [5, 'Aceptable', 'A'], [3.5, 'Insatisfactorio', 'I'], [1.5, 'Desastroso', 'D'], [0, 'Trol', 'T']];      /* desde qué nota, qué pone el sello y su letra */
CUADERNO.forEach(function(a){ a.lecciones.forEach(function(l){ LEC.push({ id:C.idLec(a, l), a:a, l:l }); }); });
try { conf = JSON.parse(localStorage.getItem('cuaderno-examen')) || {}; } catch (e) {}
function apunta(){ try { localStorage.setItem('cuaderno-examen', JSON.stringify(conf)); } catch (e) {} }
function lec(id){ return LEC.find(function(x){ return x.id === id; }); }
function tema(id, titulo){ var i = lec(id).l.temas.findIndex(function(t){ return t.t === titulo; }); return id + (i < 0 ? '' : '-' + (i + 1)); }
function baraja(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pon(html){ cuerpo.innerHTML = html; cuerpo.scrollTop = 0; }
function uno(s){ return cuerpo.querySelector(s); }
function todos(s){ return Array.prototype.slice.call(cuerpo.querySelectorAll(s)); }
function numero(v){ return v.toFixed(1).replace('.0', '').replace('.', ','); }
function anima(n, fr, op){ if (!C.anima()) return null; return n.animate(fr, op); }

function monta(){
  d = document.createElement('dialog'); d.id = 'd-examen'; d.setAttribute('aria-labelledby', 'ex-t');
  d.innerHTML = '<header><h2 id="ex-t">Examen</h2><button type="button" class="ex-x">Cerrar</button></header><div class="ex-c" tabindex="-1" autofocus></div>';
  document.body.appendChild(d); cuerpo = d.querySelector('.ex-c');
  d.querySelector('.ex-x').onclick = function(){ d.close(); };
  d.addEventListener('keydown', function(e){
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var ops = todos('.ex-ops button'), k = '1234'.indexOf(e.key) > -1 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase()); if (e.key.length === 1 && k > -1 && ops[k]) ops[k].click();
  });
}
function abre(){                                /* si se cerró a medias, sigue por donde iba */
  if (!d) monta(); if (!d.open) d.showModal();
  if (!ex) prepara(); else if (ex.i < ex.lista.length) pregunta(); else resultado(true);
}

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
  var m = baraja(ids).map(function(id){ return baraja(PREGUNTAS[id].map(function(p){ return { id:id, p:p }; })); }), r = [];
  while (r.length < n && m.length) m = m.filter(function(q){ if (r.length < n) r.push(q.pop()); return q.length; });
  return baraja(r);
}
function empieza(lista){ ex = { lista:lista.map(function(q){ return { id:q.id, p:q.p, ops:baraja([q.p[2]].concat(q.p[3])), r:null }; }), i:0 }; pregunta(); }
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
    if (b && bien) anima(b, [{ scale:'1' }, { scale:'1.03' }, { scale:'1' }], { duration:300 });
    if (b && !bien) anima(b, [{ translate:'0px' }, { translate:'-7px' }, { translate:'6px' }, { translate:'-3px' }, { translate:'0px' }], { duration:320 });
    var p = uno('.ex-pie'); p.innerHTML = '<p><b>' + (bien ? '¡Correcto!' : 'No era esa.') + '</b> ' + q.p[4] + ' <a href="#' + tema(q.id, q.p[0]) + '">Ver en los apuntes</a></p><button type="button" class="boton">' + (ult ? 'Ver la nota' : 'Siguiente') + '</button>';
    p.lastChild.onclick = function(){ ex.i++; if (ult) resultado(); else pregunta(); }; p.lastChild.focus({ preventScroll:true }); p.scrollIntoView({ block:'nearest', behavior:C.anima() ? 'smooth' : 'auto' });
  }
}
function resultado(ya){
  var n = ex.lista.length, mal = ex.lista.filter(function(q){ return q.r !== q.p[2]; }), v = Math.round((n - mal.length) / n * 100) / 10, t = TIMO.find(function(x){ return v >= x[0]; });
  pon('<div class="ex-res"><div class="ex-nota"><b>' + numero(v) + '</b><small>sobre 10</small><span class="ex-timo t-' + t[2] + '"><i>' + t[2] + '</i>' + t[1] + '</span></div><div><p class="ex-sum">Has acertado <b>' + (n - mal.length) + ' de ' + n + '</b>.</p><p class="ex-bot">' + (mal.length ? '<button type="button" class="boton" data-q="mal">Repetir las falladas</button>' : '') + '<button type="button" class="boton' + (mal.length ? ' claro' : '') + '" data-q="otro">Hacer otro examen</button></p></div>' +
    (mal.length ? '<div class="ex-mal"><h3>Para repasar</h3><ul>' + mal.map(function(q){ return '<li class="a-' + lec(q.id).a.id + '"><p>' + q.p[1] + '</p><p><b>' + q.p[2] + '</b> <a href="#' + tema(q.id, q.p[0]) + '">Ver en los apuntes</a></p></li>'; }).join('') + '</ul></div>' : '<p class="ex-pleno">Ni un solo fallo: hoy hay fiesta en la sala común.</p>') + '</div>');
  if (!ya) { anima(uno('.ex-nota b'), [{ opacity:0, scale:'.7' }, { opacity:1, scale:'1' }], { duration:350, easing:'ease-out' }); anima(uno('.ex-timo'), [{ opacity:0, scale:'2.4', rotate:'-16deg' }, { opacity:1, scale:'.94', rotate:'-6deg', offset:.7 }, { opacity:1, scale:'1', rotate:'-6deg' }], { duration:520, delay:450, easing:'cubic-bezier(.5,0,.8,.6)', fill:'backwards' }); }
  uno('.ex-bot').onclick = function(e){ var b = e.target.closest('[data-q]'); if (!b) return; if (b.dataset.q === 'mal') empieza(baraja(mal)); else { ex = null; prepara(); } };
}

window.Examen = { abre:abre, estado:function(){ return ex; } };
})();
