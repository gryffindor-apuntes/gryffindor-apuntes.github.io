/* La nota que asoma abajo, el menú «Más» y la puerta de la sala de estudio.
   Los interruptores solo enseñan y cambian: cada pieza guarda su propio estado. */
(function(){
'use strict';
/* ---------- Una nota breve, con un botón si hace falta ---------- */
var papel = document.getElementById('nota'), reloj, accion;
window.nota = function(texto, boton, fn){
  papel.firstElementChild.textContent = texto; papel.lastElementChild.textContent = boton || ''; papel.lastElementChild.hidden = !boton; accion = fn;
  papel.classList.add('ver'); clearTimeout(reloj); reloj = setTimeout(function(){ papel.classList.remove('ver'); }, 3400);
};
papel.lastElementChild.addEventListener('click', function(){ papel.classList.remove('ver'); if (accion) accion(); });
document.addEventListener('cuaderno-vuela', function(){ papel.classList.remove('ver'); });

/* ---------- Lo que solo se carga cuando hace falta ---------- */
var VER = (/\?v=\w+/.exec(document.currentScript.src) || [''])[0], pedidos = {};
function pide(f){
  return pedidos[f] = pedidos[f] || new Promise(function(si, no){
    var css = /\.css$/.test(f), x = document.createElement(css ? 'link' : 'script'); if (css) { x.rel = 'stylesheet'; x.href = f + VER; } else x.src = f + VER;
    x.onload = si; x.onerror = function(){ delete pedidos[f]; x.remove(); no(); }; document.head.appendChild(x);
  });
}
window.estudia = function(sala){
  if (!window.Cuaderno) return;
  Promise.all(['css/estudio.css', 'js/preguntas.js', 'js/estudio.js'].map(pide)).then(function(){ Estudio.abre(sala); }, function(){ window.nota('No se ha podido abrir la sala de estudio. Comprueba la conexión.'); });
};
document.getElementById('estudiar').addEventListener('click', function(){ window.estudia(); });

/* ---------- Menú «Más» ---------- */
var d = document.getElementById('d-menu'), C;
var OPS = {
  nox:{ lee:function(){ return Nox.noche(); }, cambia:function(v){ Nox.cambia(v); } },
  musica:{ lee:function(){ return document.getElementById('musica').getAttribute('aria-pressed') === 'true'; }, cambia:function(){ document.getElementById('musica').click(); } },
  papel:{ lee:function(){ return Papel.quiere(); }, cambia:function(v){ Papel.pon(v); } },
  anima:{ lee:function(){ return C.anima(); }, cambia:function(v){ C.anda(v); } }
};
function rotula(){ d.querySelectorAll('[role=switch]').forEach(function(b){ b.setAttribute('aria-checked', OPS[b.dataset.op].lee()); }); }
document.getElementById('mas').addEventListener('click', function(){ C = window.Cuaderno; if (!C) return; rotula(); d.dispatchEvent(new Event('abre')); var r = this.getBoundingClientRect(); d.style.right = C.movil() ? '' : Math.max(10, innerWidth - r.right - 60) + 'px'; d.showModal(); });
d.addEventListener('click', function(e){
  var b = e.target.closest('button'); if (!b) return;
  if (b.getAttribute('role') === 'switch') { OPS[b.dataset.op].cambia(b.getAttribute('aria-checked') !== 'true'); rotula(); setTimeout(rotula, 250); }
  else d.close();
});

/* ---------- Lecciones en PDF (las hace herramientas/pdf.py) ---------- */
var dp = document.getElementById('d-pdf');
function fila(a, l){ return '<a class="a-' + a.id + '" href="pdf/' + a.id + '-' + l.n + '.pdf" download="' + a.corto + ' - Lección ' + l.n + '.pdf"><span><small>' + a.corto + ' · Lección ' + l.n + '</small>' + l.titulo + '</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.500v11.500M7 10.500l5 5 5-5M4.500 20.500h15"/></svg></a>'; }
d.querySelector('[data-abre=pdf]').addEventListener('click', function(){
  var h = C.hojas()[C.pos()]; if (!C.movil() && !h.l) h = C.hojas()[C.pos() + 1] || h;
  document.getElementById('p-lista').innerHTML = (h.l ? '<h3>La que estás leyendo</h3>' + fila(h.a, h.l) + '<h3>Todas</h3>' : '') + CUADERNO.map(function(a){ return a.lecciones.map(function(l){ return fila(a, l); }).join(''); }).join('');
  setTimeout(function(){ dp.showModal(); dp.scrollTop = 0; }, 0);
});
document.addEventListener('cuaderno-luz', function(){ if (d.open) rotula(); });
})();
