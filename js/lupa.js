/* Al tocar un dibujo se ve en grande: sale de su sitio, crece hasta el centro y vuelve al cerrarlo. */
(function(){
'use strict';
var d = document.getElementById('d-lupa'), marco = d.querySelector('.cuadro'), pie = d.querySelector('p'), de = null, C, cierra = false;
function nombre(i){ var m = /dib\/([\w-]+)\.webp/.exec(i.getAttribute('src') || ''); return m && m[1]; }
function texto(i){ var f = i.closest('figure'), c = f && f.querySelectorAll('img').length === 1 && f.querySelector('figcaption'); return c ? c.textContent : i.alt || ''; }
function vuelo(ida){                            /* del sitio del dibujo en la hoja al centro de la pantalla, o al revés */
  var a = de.getBoundingClientRect(), b = marco.getBoundingClientRect(), k = a.width / b.width;
  var sitio = [{ transform:'translate(' + (a.left + a.width / 2 - b.left - b.width / 2).toFixed(1) + 'px,' + (a.top + a.height / 2 - b.top - b.height / 2).toFixed(1) + 'px) scale(' + k.toFixed(4) + ')' }, { transform:'none' }];
  return marco.animate(ida ? sitio : sitio.reverse(), { duration:ida ? 400 : 300, easing:ida ? 'cubic-bezier(.2,.75,.25,1)' : 'cubic-bezier(.45,.05,.25,1)', fill:'both' });
}
function abre(img){
  var n = nombre(img); C = window.Cuaderno; if (!n || !C) return; de = img; cierra = false;
  var m = MEDIDAS[n], g = window.GRANDES && GRANDES[n], t = texto(img), alto = innerHeight * (t ? .70 : .80), ancho = Math.min(innerWidth - 84, 760), e = Math.min(ancho / m[0], alto / m[1], 560 / Math.max(m[0], m[1]) * (innerWidth > 820 ? 1.15 : 1)), W = m[0] * e, H = m[1] * e;
  marco.style.width = W.toFixed(1) + 'px'; marco.style.height = H.toFixed(1) + 'px'; marco.innerHTML = '';
  var i = new Image(); i.src = 'img/dib/' + n + '.webp'; i.alt = img.alt; marco.appendChild(i);
  if (g) { var f = new Image(); f.src = 'img/gran/' + n + '.webp'; f.decode().then(function(){ if (i.isConnected) i.src = f.src; }, function(){}); }     /* la versión fina llega un instante después */
  pie.textContent = t; pie.hidden = !t; d.showModal();
  if (!C.anima()) return;
  img.style.visibility = 'hidden'; var capas = document.querySelectorAll('.vivo'); capas.forEach(function(v){ v.style.visibility = 'hidden'; });
  vuelo(true).onfinish = function(){ if (window.VIDA && VIDA[n] && d.open && de === img) { var c = Vivo.capa(n, W, H); c.style.inset = 0; marco.appendChild(c); if (VIDA[n].b) setTimeout(function(){ if (c.isConnected) i.style.opacity = 0; }, 420); } };
}
function fuera(){
  if (!d.open || cierra) return; cierra = true; var i = marco.querySelector('img'), v = marco.querySelector('.vivo'); if (v) v.remove(); if (i) i.style.opacity = '';
  function fin(){ d.close(); }
  if (!C.anima() || !de.isConnected) fin(); else { d.classList.add('seva'); vuelo(false).onfinish = fin; }
}
d.addEventListener('close', function(){ d.classList.remove('seva'); marco.getAnimations().forEach(function(a){ a.cancel(); }); if (de) de.style.visibility = ''; document.querySelectorAll('.vivo').forEach(function(v){ v.style.visibility = ''; }); marco.innerHTML = ''; de = null; });
d.addEventListener('cancel', function(e){ e.preventDefault(); fuera(); });
d.addEventListener('click', function(e){ e.stopPropagation(); fuera(); });
document.addEventListener('click', function(e){
  C = window.Cuaderno; var i = e.target; if (!C || i.tagName !== 'IMG' || !i.classList.contains('dib') || i.classList.contains('esc') || i.closest('a,button,dialog') || !C.quieto() || C.cogida) return;
  abre(i);
});
window.Lupa = { abre:abre };
})();
