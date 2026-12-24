/* Nox y Lumos: apaga la sala y deja solo la luz de la varita, que sigue al ratón. En pantallas táctiles la luz se queda quieta sobre la hoja.
   Se cambia con el botón de la luna, desde «Más» o escribiendo «nox» o «lumos» con el teclado. */
(function(){
'use strict';
var $ = function(id){ return document.getElementById(id); }, capa = $('oscuro'), luz = capa.firstElementChild, palabra = $('palabra'), boton = $('nox'), noche = false;
var x = innerWidth / 2, y = innerHeight * .42, mx = x, my = y, reloj = 0, antes = 0, dedo = matchMedia('(pointer:coarse)').matches;
function guarda(v){ try { sessionStorage.setItem('cuaderno-nox', v ? 'si' : 'no'); } catch (e) {} }
function mide(){ return 2.3 * Math.max(innerWidth, innerHeight) / 1024; }
function pon(){ if (!dedo) luz.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + mide().toFixed(3) + ')'; }
function cuadro(t){
  var p = 1 - Math.exp(-(antes ? Math.min(.05, (t - antes) / 1000) : .016) * 12); antes = t; x += (mx - x) * p; y += (my - y) * p; pon();
  reloj = Math.abs(mx - x) + Math.abs(my - y) > .4 ? requestAnimationFrame(cuadro) : 0;
}
document.addEventListener('pointermove', function(e){ mx = e.clientX; my = e.clientY; if (noche && !dedo && !reloj) { antes = 0; reloj = requestAnimationFrame(cuadro); } }, { passive:true });
addEventListener('resize', function(){ if (noche) pon(); });

function rotula(){ boton.setAttribute('aria-pressed', noche); boton.title = noche ? 'Lumos: encender la luz' : 'Nox: apagar la luz'; boton.setAttribute('aria-label', boton.title); document.dispatchEvent(new CustomEvent('cuaderno-luz', { detail:{ noche:noche } })); }
function cambia(v, seco){
  if (v === noche) return; noche = v; guarda(v); rotula(); cancelAnimationFrame(reloj); reloj = 0; x = mx; y = my; pon();
  var suave = !seco && window.Cuaderno && Cuaderno.anima(), a = capa.getAnimations ? capa.getAnimations({ subtree:true }) : []; a.forEach(function(n){ n.cancel(); });
  document.documentElement.classList.toggle('nox', noche); capa.hidden = false;
  if (!suave) { capa.hidden = !noche; return; }
  var fin = capa.animate(noche ? [{ opacity:0 }, { opacity:1 }] : [{ opacity:1 }, { opacity:.9, offset:.25 }, { opacity:0 }], { duration:noche ? 850 : 1050, easing:'cubic-bezier(.4,0,.3,1)' });
  luz.animate(noche ? [{ scale:'2.8' }, { scale:'1' }] : [{ scale:'1' }, { scale:'.82', offset:.16 }, { scale:'4' }], { duration:noche ? 950 : 1050, easing:noche ? 'cubic-bezier(.2,.7,.2,1)' : 'cubic-bezier(.5,0,.6,1)' });
  fin.onfinish = function(){ if (!noche) capa.hidden = true; };
  palabra.textContent = noche ? 'Nox' : 'Lumos'; palabra.className = noche ? 'nox' : 'lumos';
  palabra.getAnimations().forEach(function(n){ n.cancel(); });
  palabra.animate([{ opacity:0, clipPath:'inset(-40% 100% -40% -10%)' }, { opacity:1, offset:.10 }, { opacity:1, clipPath:'inset(-40% -10% -40% -10%)', offset:.36 }, { opacity:1, clipPath:'inset(-40% -10% -40% -10%)', offset:.62 }, { opacity:0, clipPath:'inset(-40% -10% -40% -10%)' }], { duration:1500, easing:'ease-out' });
}
boton.addEventListener('click', function(){ cambia(!noche); });
var escrito = '';
document.addEventListener('keydown', function(e){
  if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
  escrito = (escrito + e.key.toLowerCase()).slice(-5); if (escrito.slice(-3) === 'nox') cambia(true); else if (escrito === 'lumos') cambia(false);
});
/* al recargar sigue como estaba; quien entra de nuevo con su Lumos Maxima encuentra la sala encendida */
var estaba = null; try { estaba = sessionStorage.getItem('cuaderno-nox'); } catch (e) {}
capa.classList.toggle('fija', dedo); if (document.documentElement.classList.contains('noche')) guarda(false); else if (estaba === 'si') cambia(true, true);
rotula();
window.Nox = { cambia:cambia, noche:function(){ return noche; } };
})();
