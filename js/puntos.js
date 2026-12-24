/* Puntos para Gryffindor: se ganan en los repasos de las hojas y en la sala de estudio, y se ven caer en el reloj de rubíes.
   Se guardan en este navegador. Cada acierto cuenta una vez al día: repetir siempre lo mismo no suma. */
(function(){
'use strict';
var K = 'cuaderno-puntos', COPA = 500, d = null;
try { d = JSON.parse(localStorage.getItem(K)); } catch (e) {}
if (!d || !(d.total >= 0) || !Array.isArray(d.hoy)) d = { total:0, visto:0, dia:'', hoy:[] };
function fecha(){ var f = new Date(); return f.getFullYear() + '-' + (f.getMonth() + 1) + '-' + f.getDate(); }
function hoy(){ if (d.dia !== fecha()) { d.dia = fecha(); d.hoy = []; } return d.hoy; }
function guarda(){ try { localStorage.setItem(K, JSON.stringify(d)); } catch (e) {} }
function tiene(clave){ return hoy().indexOf(clave) > -1; }
function suma(clave, n, de){                    /* devuelve lo que ha sumado de verdad; «de» es lo que se ha acertado, y de ahí sale el rubí */
  if (tiene(clave)) return 0;
  d.hoy.push(clave); d.total += n; guarda(); if (de) vuela(n, de);
  document.dispatchEvent(new CustomEvent('cuaderno-puntos', { detail:{ n:n, total:d.total } })); return n;
}
function vuela(n, de){
  var r = de.getBoundingClientRect(), x = document.createElement('div'); x.className = 'mas-p'; x.setAttribute('aria-hidden', 'true'); x.innerHTML = '<i class="rubi"></i>+' + n;
  x.style.left = Math.min(innerWidth - 60, r.left + Math.min(r.width / 2, 120)) + 'px'; x.style.top = Math.max(50, r.top) + 'px'; (de.closest('dialog') || document.body).appendChild(x);
  x.animate([{ opacity:0, translate:'-50% 6px', scale:'.6' }, { opacity:1, translate:'-50% -14px', scale:'1.15', offset:.22 }, { opacity:1, translate:'-50% -26px', scale:'1', offset:.65 }, { opacity:0, translate:'-50% -52px', scale:'.95' }], { duration:1500, easing:'ease-out' }).onfinish = function(){ x.remove(); };
}

/* los repasos de las hojas: al destapar una respuesta asoma un rubí, que se toca si se sabía */
function clave(b){ return 'r:' + b.parentNode.firstChild.textContent.slice(0, 48); }
document.addEventListener('cuaderno-quieto', function(){ document.querySelectorAll('#libro .pl:not(.oculta) .sabia').forEach(function(b){ var si = tiene(clave(b)); b.classList.toggle('si', si); b.disabled = si; }); });
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('.sabia'); if (!b || !window.Cuaderno) return;
  if (suma(clave(b), 2, b)) window.nota('Llevas ' + d.total + ' puntos para Gryffindor', 'Ver el reloj', function(){ window.estudia('puntos'); });
  b.classList.add('si'); b.disabled = true;
});
window.Puntos = { COPA:COPA, suma:suma, tiene:tiene, total:function(){ return d.total; },
  visto:function(v){ if (v === undefined) return Math.min(d.visto || 0, d.total); d.visto = v; guarda(); },
  borra:function(){ d = { total:0, visto:0, dia:fecha(), hoy:[] }; guarda(); document.dispatchEvent(new CustomEvent('cuaderno-puntos', { detail:{ n:0, total:0 } })); } };
})();
