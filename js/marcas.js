/* Marcapáginas y «Seguir por donde iba». Todo se guarda en este navegador (localStorage), nada sale de aquí.
   Las marcas se apuntan por tema («pociones-1-3»), no por número de hoja: valen igual en el móvil y en el ordenador. */
(function(){
'use strict';
var $ = function(id){ return document.getElementById(id); }, C, marcas = lee('cuaderno-marcas') || [], ultima = lee('cuaderno-ultima'), dl = $('d-marcas'), lista = $('m-lista');
function lee(k){ try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function guarda(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
if (!Array.isArray(marcas)) marcas = [];

function hoja(id){ var i = C.busca(id); return C.movil() || !i ? i : i % 2 ? i : i - 1; }       /* la hoja (o el pliego) donde está ese tema ahora */
function nombre(i){                             /* cómo se llama lo que hay en la página i */
  var h = C.hojas()[i], x = { indice:'Índice', hechizos:'Hechizos estudiados', creditos:'Agradecimientos', exlibris:'Apuntes de clase', portada:'Portada' }[h.tipo];
  return x ? { t:x, s:'' } : { t:h.tipo === 'texto' ? h.l.temas[h.p.tema].t : h.l.titulo, s:h.a.corto + ' · Lección ' + h.l.n, a:h.a.id };
}
function elegida(){ var i = C.pos(), h = C.hojas(); return !C.movil() && i && h[i].tipo !== 'texto' && h[i + 1] && h[i + 1].tipo === 'texto' ? i + 1 : i; }
function aqui(){ var p = C.pos(); return marcas.filter(function(m){ return hoja(m.id) === p; }); }

function marca(){
  if (!C) return; var ya = aqui();
  if (ya.length) { marcas = marcas.filter(function(m){ return ya.indexOf(m) < 0; }); window.nota('Cinta quitada'); }
  else { var i = elegida(), n = nombre(i); marcas.push({ id:C.hojas()[i].id, t:n.t, s:n.s, a:n.a }); if (marcas.length > 40) marcas.shift(); window.nota('Hoja marcada', 'Ver marcapáginas', abre); }
  guarda('cuaderno-marcas', marcas); viste(true);
}

function viste(nueva){                          /* la cinta de esta hoja y las banderitas de las demás */
  if (!C || !C.quieto()) return; var p = C.pos(), hay = aqui().length > 0, l = C.libro, c = l.querySelector('.cinta-m'), b = $('marcar');
  b.setAttribute('aria-pressed', hay); b.title = hay ? 'Quitar la cinta de esta hoja' : 'Poner una cinta en esta hoja'; b.disabled = p === 0;
  if (hay && !c) { c = document.createElement('div'); c.className = 'cinta-m' + (nueva ? ' nueva' : ''); c.innerHTML = '<i></i>'; l.appendChild(c); } else if (!hay && c) c.remove();
  var n = l.querySelector('.banderas'); if (n) n.remove(); if (C.movil() || !p) return;
  var q = marcas.map(function(m){ return { m:m, i:hoja(m.id) }; }).filter(function(x){ return x.i !== p && x.i > 0; }).sort(function(x, y){ return x.i - y.i; }); if (!q.length) return;
  n = document.createElement('nav'); n.className = 'banderas'; n.setAttribute('aria-label', 'Marcapáginas');
  var tot = C.hojas().length, antes = -99;
  q.forEach(function(x, k){                     /* antes de esta hoja, a la izquierda; después, a la derecha */
    var iz = x.i < p, sitio = iz ? 40 + 480 * x.i / Math.max(p, 1) : 640 + 480 * (x.i - p) / Math.max(tot - p, 1), a = document.createElement('a'); if (!iz && antes < 640) antes = 612;
    sitio = Math.min(Math.max(sitio, antes + 28), 1200 - 40 - (q.length - 1 - k) * 28); antes = sitio;
    a.href = '#' + x.m.id; a.className = 'ban' + (x.m.a ? ' a-' + x.m.a : ''); a.style.left = sitio.toFixed(0) + 'px'; a.innerHTML = '<span></span>'; a.firstChild.textContent = x.m.t + (x.m.s ? ' · ' + x.m.s : ''); a.setAttribute('aria-label', 'Ir a ' + a.textContent); if (sitio > 900) a.classList.add('dcha'); n.appendChild(a);
  });
  l.appendChild(n);
}
function pinta(){
  lista.textContent = ''; $('m-nada').hidden = marcas.length > 0;
  if (C) marcas.slice().sort(function(x, y){ return hoja(x.id) - hoja(y.id); }).forEach(function(m){
    var li = document.createElement('li'), a = document.createElement('a'), b = document.createElement('button'); a.href = '#' + m.id; if (m.a) a.className = 'a-' + m.a; a.innerHTML = '<b></b><small></small>'; a.firstChild.textContent = m.t; a.lastChild.textContent = m.s;
    b.type = 'button'; b.className = 'fuera'; b.textContent = '✕'; b.setAttribute('aria-label', 'Quitar el marcapáginas de ' + m.t); b.onclick = function(){ marcas.splice(marcas.indexOf(m), 1); guarda('cuaderno-marcas', marcas); pinta(); viste(); }; li.appendChild(a); li.appendChild(b); lista.appendChild(li);
  });
}
function abre(){ pinta(); dl.showModal(); }

/* ---------- Seguir por donde iba ---------- */
function apunta(){
  var i = elegida(), h = C.hojas()[i], v = C.libro.querySelector('.sigue');
  if (h.tipo === 'texto' || h.tipo === 'hechizos') { var n = nombre(i); ultima = { id:h.id, t:n.t, s:n.s }; guarda('cuaderno-ultima', ultima); }
  if (C.pos() || !ultima || !ultima.id) { if (v) v.remove(); return; }
  if (v) return; v = document.createElement('a'); v.className = 'sigue'; v.href = '#' + ultima.id; v.innerHTML = '<small>Seguir por donde ibas</small><b></b><span></span>'; v.children[1].textContent = ultima.t; v.children[2].textContent = ultima.s; C.libro.appendChild(v);
}

$('marcar').addEventListener('click', marca);
$('d-menu').addEventListener('abre', function(){ $('m-cuantos').textContent = marcas.length || ''; });
document.querySelector('[data-abre=marcas]').addEventListener('click', function(){ setTimeout(abre, 0); });
document.addEventListener('cuaderno-monta', function(){ C = window.Cuaderno; });
document.addEventListener('cuaderno-quieto', function(){ viste(); apunta(); });
document.addEventListener('cuaderno-vuela', function(){ var v = C.libro.querySelector('.sigue'); if (v) v.classList.add('seva'); });
window.Marcas = { todas:function(){ return marcas; }, ultima:function(){ return ultima; } };
})();
